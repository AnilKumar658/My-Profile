import React, { useState } from "react";
import { Icon } from "./Icons";
import { terminalLogs } from "../../data/terminal";

export const InteractiveTerminal = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [copied, setCopied] = useState(false);

  const tabsConfig = [
    { id: "profile", label: "profile.sh", icon: "terminal", lang: "Shell" },
    { id: "calendar", label: "calendar_sync.ts", icon: "code", lang: "TypeScript" },
    { id: "mri", label: "mri_classifier.py", icon: "brain", lang: "Python / PyTorch" }
  ];

  const snippets = {
    profile: terminalLogs,
    calendar: [
      { text: "// Jusbook — multi-calendar availability merger", type: "comment" },
      { text: "export async function getAvailableSlots(orgId: string, date: string) {", type: "info" },
      { text: "  const [jusbook, google, outlook] = await Promise.all([", type: "cmd" },
      { text: "    getJusbookEvents(orgId, date),", type: "plain" },
      { text: "    fetchGoogleCalendarEvents(orgId, date),", type: "plain" },
      { text: "    fetchOutlookCalendarEvents(orgId, date),", type: "plain" },
      { text: "  ]);", type: "cmd" },
      { text: "  const merged = detectConflicts([...jusbook, ...google, ...outlook]);", type: "info" },
      { text: "  return computeOpenSlots(merged, { timezone: 'Asia/Kolkata' });", type: "success" },
      { text: "}", type: "plain" }
    ],
    mri: [
      { text: "# Brain Tumor Detection — PyTorch CNN inference", type: "comment" },
      { text: "import torch", type: "cmd" },
      { text: "import cv2", type: "cmd" },
      { text: "", type: "plain" },
      { text: "def predict_mri(image_path: str, model: torch.nn.Module):", type: "info" },
      { text: "    img = cv2.imread(image_path)", type: "plain" },
      { text: "    tensor = preprocess_scan(img, size=(224, 224))", type: "plain" },
      { text: "    with torch.no_grad():", type: "cmd" },
      { text: "        logits = model(tensor.unsqueeze(0))", type: "highlight" },
      { text: "    return torch.softmax(logits, dim=1).argmax().item()", type: "success" }
    ]
  };

  const currentSnippet = snippets[activeTab];

  const handleCopy = () => {
    const textToCopy = currentSnippet.map((line) => line.text).join("\n");
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeTabMeta = tabsConfig.find((t) => t.id === activeTab) || tabsConfig[0];

  return (
    <div className="terminal-window">
      <div className="terminal-header">
        <div className="terminal-controls" aria-hidden="true">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <div className="terminal-tabs" role="tablist" aria-label="Code samples">
          {tabsConfig.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`terminal-tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
              title={`Switch to ${tab.label}`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        <button
          className="terminal-copy-btn"
          onClick={handleCopy}
          aria-label="Copy snippet to clipboard"
          title="Copy snippet"
        >
          <Icon name={copied ? "check" : "copy"} size={12} />
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>

      <div className="terminal-body" role="tabpanel">
        {currentSnippet.map((log, idx) => (
          <div key={idx} className={`terminal-line line-${log.type}`}>
            <span className="line-num">{idx + 1}</span>
            <span className="line-content">{log.text || " "}</span>
          </div>
        ))}
      </div>

      <div className="terminal-status-bar">
        <div className="terminal-status-left">
          <span className="terminal-status-dot" />
          <span>{activeTabMeta.lang}</span>
          <span>• UTF-8</span>
        </div>
        <div className="terminal-status-right">
          <span>{currentSnippet.length} lines</span>
        </div>
      </div>
    </div>
  );
};
