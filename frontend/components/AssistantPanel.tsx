
"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ChangeEvent } from "react";

import {
  ArrowUp,
  Bot,
  FileText,
  Mic,
  MicOff,
  Paperclip,
  Sparkles,
  WandSparkles,
  X,
  LoaderCircle,
} from "lucide-react";

import {
  sendMessage,
  uploadFile,
  type ChatAttachment,
} from "@/services/api";

type SpeechRecognitionAlternativeLike = {
  transcript: string;
};

type SpeechRecognitionResultLike = {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
};

type SpeechRecognitionEventLike = {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
};

type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

type SpeechWindow = Window & {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
};

type Message = {
  role: "assistant" | "user";
  content: string;
  intent?: string;
};

const MAX_FILES = 5;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_EXTENSIONS = [
  ".pdf",
  ".docx",
  ".txt",
  ".md",
  ".csv",
  ".json",
];

const suggestions = [
  {
    title: "Research a topic",
    description: "Find useful information from the web",
    prompt:
      "Research the latest trends in AI agents and summarize the key findings.",
  },
  {
    title: "Build something",
    description: "Get help with code and architecture",
    prompt:
      "Help me design a clean Python FastAPI project structure.",
  },
  {
    title: "Create a document",
    description: "Create a downloadable Markdown report",
    prompt:
      "Create a practical project planning report for my AI assistant.",
  },
];

function speechLanguage(text: string): string {
  if (/[\u0900-\u097F]/.test(text)) return "hi-IN";

  if (
    /\b(hai|hain|kya|kaise|mujhe|banao|batao|chahiye|karna|krdo)\b/i.test(
      text,
    )
  ) {
    return "hi-IN";
  }

  return "en-IN";
}

export function AssistantPanel() {
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState("");

  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const [threadId] = useState(() => `shubham-${Date.now()}`);

  const [listening, setListening] = useState(false);
  const [wakeEnabled, setWakeEnabled] = useState(false);
  const [speechError, setSpeechError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const wakeEnabledRef = useRef(false);
  const greetingRef = useRef(false);
  const waitingForCommandRef = useRef(false);

  function speak(text: string, lang: string) {
    if (
      !text ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 1;

    window.speechSynthesis.speak(utterance);
  }

  async function handleFileSelection(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const selectedFiles = Array.from(event.target.files ?? []);

    // Allow selecting the same file again later.
    event.target.value = "";

    if (!selectedFiles.length) return;

    setUploadError("");

    if (attachments.length + selectedFiles.length > MAX_FILES) {
      setUploadError(`Maximum ${MAX_FILES} files can be attached.`);
      return;
    }

    setUploading(true);

    try {
      for (const file of selectedFiles) {
        const extension = `.${file.name.split(".").pop()?.toLowerCase()}`;

        if (!ALLOWED_EXTENSIONS.includes(extension)) {
          throw new Error(
            `${file.name}: Unsupported file type. Use PDF, DOCX, TXT, MD, CSV or JSON.`,
          );
        }

        if (file.size > MAX_FILE_SIZE) {
          throw new Error(`${file.name}: File size must be 10 MB or less.`);
        }

        const alreadyAdded = attachments.some(
          (item) => item.file_name === file.name,
        );

        if (alreadyAdded) continue;

        const uploaded = await uploadFile(file);

        setAttachments((current) => {
          if (current.length >= MAX_FILES) return current;

          return [...current, uploaded];
        });
      }
    } catch (uploadRequestError) {
      const message =
        uploadRequestError instanceof Error
          ? uploadRequestError.message
          : "Could not upload the selected file.";

      setUploadError(message);
    } finally {
      setUploading(false);
    }
  }

  function removeAttachment(fileName: string) {
    setAttachments((current) =>
      current.filter((item) => item.file_name !== fileName),
    );
  }

  async function submitMessage(
    event?: FormEvent,
    preset?: string,
  ) {
    event?.preventDefault();

    const text = (preset ?? input).trim();
    const currentAttachments = [...attachments];

    if ((!text && currentAttachments.length === 0) || busy || uploading) {
      return;
    }

    const messageText =
      text ||
      "Please analyze the attached file(s) and summarize their contents.";

    const displayText =
      currentAttachments.length > 0
        ? `${messageText}\n\nAttached files: ${currentAttachments
            .map((file) => file.file_name)
            .join(", ")}`
        : messageText;

    setMessages((current) => [
      ...current,
      { role: "user", content: displayText },
    ]);

    setInput("");
    setError("");

    setBusy(true);

    try {
      const result = await sendMessage(
        messageText,
        threadId,
        currentAttachments,
      );

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: result.answer,
          intent: result.intent,
        },
      ]);

      setAttachments((current) =>
        current.filter(
          (item) =>
            !currentAttachments.some(
              (uploaded) => uploaded.file_name === item.file_name,
            ),
        ),
      );

      speak(
        result.spoken_response || "Your result is ready. Check your screen.",
        speechLanguage(messageText),
      );
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : "Something went wrong. Please try again.";

      setError(message);

      speak(
        "I could not complete that request. Please check the screen.",
        speechLanguage(messageText),
      );
    } finally {
      setBusy(false);
    }
  }

  function getRecognitionConstructor() {
    const speechWindow = window as SpeechWindow;

    return (
      speechWindow.SpeechRecognition ??
      speechWindow.webkitSpeechRecognition
    );
  }

  function startRecognition(continuous: boolean): boolean {
    const Constructor = getRecognitionConstructor();

    if (!Constructor) {
      setSpeechError(
        "Voice input needs the latest Chrome or Microsoft Edge. Please allow microphone access.",
      );

      return false;
    }

    try {
      recognitionRef.current?.abort();

      const recognition = new Constructor();

      recognition.lang = "en-IN";
      recognition.continuous = continuous;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let finalText = "";

        for (
          let index = event.resultIndex;
          index < event.results.length;
          index += 1
        ) {
          const item = event.results[index];

          if (item.isFinal) {
            finalText += item[0].transcript + " ";
          }
        }

        const transcript = finalText.trim();

        if (!transcript) return;

        if (continuous) {
          const wakeMatch = transcript.match(
            /\b(?:hey\s+)?shubham\b[,:]?\s*(.*)/i,
          );

          if (wakeMatch) {
            const command = wakeMatch[1].trim();

            if (command) {
              void submitMessage(undefined, command);
            } else {
              waitingForCommandRef.current = true;
            }
          } else if (waitingForCommandRef.current) {
            waitingForCommandRef.current = false;
            void submitMessage(undefined, transcript);
          }
        } else {
          recognition.stop();
          setListening(false);
          void submitMessage(undefined, transcript);
        }
      };

      recognition.onerror = (event) => {
        if (event.error !== "no-speech" && event.error !== "aborted") {
          setSpeechError(
            `Microphone: ${event.error}. Check browser microphone permission.`,
          );
        }
      };

      recognition.onend = () => {
        if (continuous && wakeEnabledRef.current) {
          window.setTimeout(() => {
            if (wakeEnabledRef.current) {
              try {
                recognition.start();
              } catch {
                // Browser is still closing the previous session.
              }
            }
          }, 500);
        } else {
          setListening(false);
        }
      };

      recognitionRef.current = recognition;

      const beginListening = () => {
        try {
          recognition.start();
          setListening(true);
          setSpeechError("");
        } catch {
          setSpeechError(
            "Could not start microphone. Please try again.",
          );

          setListening(false);
        }
      };

      if (!continuous && !greetingRef.current) {
        greetingRef.current = true;

        const greeting = new SpeechSynthesisUtterance(
          "Hello! How can I help you?",
        );

        greeting.lang = "en-IN";
        greeting.onend = beginListening;

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(greeting);
      } else {
        beginListening();
      }

      return true;
    } catch {
      setSpeechError(
        "Could not initialize microphone. Allow microphone access and try again.",
      );

      setListening(false);
      return false;
    }
  }

  function toggleWakeWord() {
    if (wakeEnabled) {
      wakeEnabledRef.current = false;
      setWakeEnabled(false);

      recognitionRef.current?.stop();
      setListening(false);

      return;
    }

    waitingForCommandRef.current = false;

    const started = startRecognition(true);

    wakeEnabledRef.current = started;
    setWakeEnabled(started);
  }

  useEffect(() => {
    return () => {
      wakeEnabledRef.current = false;
      recognitionRef.current?.abort();

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <section className="assistant-panel">
      <div className="welcome-row">
        <div>
          <div className="eyebrow">
            <Sparkles size={14} />
            YOUR AI WORKSPACE
          </div>

          <h1>Good morning, Shubham.</h1>

          <p>
            Think bigger. Delegate the work. I&apos;m ready when you are.
          </p>
        </div>

        <div className="status-pill">
          <span />
          SYSTEM READY
        </div>
      </div>

      <div className="composer-card">
        <div className="composer-heading">
          <div className="assistant-symbol">
            <WandSparkles size={20} />
          </div>

          <div>
            <strong>What can I help you accomplish?</strong>
            <span>
              Ask a question or delegate a task to your AI agents.
            </span>
          </div>
        </div>

        <form onSubmit={(event) => void submitMessage(event)}>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Tell your assistant what you need..."
            rows={3}
            aria-label="Message your personal assistant"
          />

          {/* Hidden file picker */}
          <input
            ref={fileInputRef}
            className="upload-input"
            type="file"
            accept=".pdf,.docx,.txt,.md,.csv,.json"
            multiple
            onChange={(event) => void handleFileSelection(event)}
          />

          {/* Selected attachments */}
          {attachments.length > 0 && (
            <div className="attachment-list">
              {attachments.map((file) => (
                <div
                  className="attachment-chip"
                  key={file.file_name}
                >
                  <FileText size={15} />

                  <span title={file.file_name}>
                    {file.file_name}
                  </span>

                  <button
                    type="button"
                    className="attachment-remove"
                    onClick={() => removeAttachment(file.file_name)}
                    aria-label={`Remove ${file.file_name}`}
                    title="Remove file"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="composer-actions">
            {/* FUNCTIONAL UPLOAD BUTTON */}
            <button
              className="subtle-icon"
              type="button"
              title="Upload documents"
              aria-label="Upload documents"
              disabled={busy || uploading || attachments.length >= MAX_FILES}
              onClick={() => fileInputRef.current?.click()}
            >
              {uploading ? (
                <LoaderCircle size={18} className="upload-spinner" />
              ) : (
                <Paperclip size={18} />
              )}
            </button>

            <button
              className={`voice-button ${
                listening && !wakeEnabled ? "voice-active" : ""
              }`}
              type="button"
              onClick={() => {
                if (listening && !wakeEnabled) {
                  recognitionRef.current?.stop();
                  setListening(false);
                } else if (!wakeEnabled) {
                  greetingRef.current = false;
                  startRecognition(false);
                }
              }}
              title="Start voice conversation"
            >
              {listening && !wakeEnabled ? (
                <MicOff size={15} />
              ) : (
                <Mic size={15} />
              )}

              {listening && !wakeEnabled ? "Stop" : "Mic"}
            </button>

            <button
              className={`wake-button ${
                wakeEnabled ? "wake-active" : ""
              }`}
              type="button"
              onClick={toggleWakeWord}
              title="Enable or disable Hey Shubham wake word"
            >
              {wakeEnabled
                ? "Hey Shubham: ON"
                : "Hey Shubham: OFF"}
            </button>

            <span className="composer-hint">
              Groq-powered · LangGraph agents
            </span>

            <button
              className="send-button"
              type="submit"
              disabled={
                (!input.trim() && attachments.length === 0) ||
                busy ||
                uploading
              }
            >
              {busy ? "Working..." : "Send"}
              <ArrowUp size={16} />
            </button>
          </div>
        </form>
      </div>

      {uploadError && (
        <div className="error-banner">{uploadError}</div>
      )}

      {error && <div className="error-banner">{error}</div>}

      {speechError && (
        <div className="error-banner">{speechError}</div>
      )}

      {wakeEnabled && (
        <div className="voice-hint">
          Listening for “Hey Shubham”. Keep this dashboard open and
          allow microphone access.
        </div>
      )}

      {messages.length > 0 ? (
        <div className="conversation">
          <div className="section-heading">
            <h2>Conversation</h2>
            <span>{messages.length} messages</span>
          </div>

          {messages.map((message, index) => (
            <article
              className={`message ${message.role}`}
              key={`${message.role}-${index}`}
            >
              <div className="message-icon">
                {message.role === "assistant" ? (
                  <Bot size={17} />
                ) : (
                  "S"
                )}
              </div>

              <div className="message-body">
                <div className="message-meta">
                  <strong>
                    {message.role === "assistant"
                      ? "Assistant"
                      : "You"}
                  </strong>

                  {message.intent && (
                    <span className="intent-tag">
                      {message.intent} agent
                    </span>
                  )}
                </div>

                <p>{message.content}</p>
              </div>
            </article>
          ))}

          {busy && (
            <div className="loading-line">
              Your agents are working on it…
            </div>
          )}
        </div>
      ) : (
        <div className="suggestions-section">
          <div className="section-heading">
            <h2>Start with an idea</h2>
            <span>QUICK ACTIONS</span>
          </div>

          <div className="suggestion-grid">
            {suggestions.map((suggestion) => (
              <button
                className="suggestion-card"
                key={suggestion.title}
                onClick={() =>
                  void submitMessage(undefined, suggestion.prompt)
                }
                type="button"
              >
                <span className="suggestion-icon">
                  <Sparkles size={17} />
                </span>

                <strong>{suggestion.title}</strong>
                <span>{suggestion.description}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
