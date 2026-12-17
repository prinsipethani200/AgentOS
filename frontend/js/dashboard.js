document.addEventListener("DOMContentLoaded", () => {
  // Dynamic Greeting based on time of day
  const greetingEl = document.getElementById("greetingText");
  const hour = new Date().getHours();
  if (hour < 12) greetingEl.textContent = "Good morning!";
  else if (hour < 18) greetingEl.textContent = "Good afternoon!";
  else greetingEl.textContent = "Good evening!";

  // Sidebar Navigation Switching
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      navItems.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");
      const viewName = btn.getAttribute("data-view");
      appendLog("System", `Navigated to ${viewName} view`);
    });
  });

  // File Attachment Handler
  const attachBtn = document.getElementById("attachBtn");
  const fileInput = document.getElementById("fileInput");
  const attachedFileName = document.getElementById("attachedFileName");

  attachBtn.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
      attachedFileName.textContent = `Attached: ${fileInput.files[0].name}`;
    }
  });

  // Run Workflow Interaction
  const runWorkflowBtn = document.getElementById("runWorkflowBtn");
  const objectiveInput = document.getElementById("objectiveInput");
  const activeWorkflowTitle = document.getElementById("activeWorkflowTitle");
  const progressBarFill = document.getElementById("progressBarFill");
  const progressLabel = document.getElementById("progressLabel");

  runWorkflowBtn.addEventListener("click", () => {
    const prompt = objectiveInput.value.trim();
    if (!prompt) {
      objectiveInput.focus();
      return;
    }

    activeWorkflowTitle.textContent = prompt.length > 52 ? `${prompt.slice(0, 52)}...` : prompt;
    progressBarFill.style.width = "18%";
    progressLabel.textContent = "Task Progress — Master Agent: Decomposing objective (18%)";
    appendLog("Master", `New objective received: "${prompt}"`);
    objectiveInput.value = "";
    attachedFileName.textContent = "";
  });

  // Human-in-the-Loop Approval Controls
  const approveBtn = document.getElementById("approveBtn");
  const rejectBtn = document.getElementById("rejectBtn");
  const approvalActionCard = document.getElementById("approvalActionCard");
  const pendingApprovalCard = document.getElementById("pendingApprovalCard");
  const pendingApprovalCount = document.getElementById("pendingApprovalCount");
  const pendingApprovalSub = document.getElementById("pendingApprovalSub");
  const navApprovalCount = document.getElementById("navApprovalCount");
  const approvalHeadline = document.getElementById("approvalHeadline");
  const approvalControls = document.getElementById("approvalControls");

  function resolveApproval(decision) {
    pendingApprovalCount.textContent = "00";
    pendingApprovalSub.textContent = "All clear";
    pendingApprovalCard.classList.remove("warning-tint");
    approvalActionCard.classList.remove("warning-tint");
    navApprovalCount.style.display = "none";

    if (decision === "approved") {
      approvalHeadline.textContent = "Action approved — Sandbox executing";
      progressBarFill.style.width = "88%";
      progressLabel.textContent = "Task Progress — Testing Agent: Running pytest suite (88%)";
      appendLog("User", "Approved sandbox execution for Coding Agent");
    } else {
      approvalHeadline.textContent = "Action rejected by user";
      appendLog("User", "Rejected sandbox execution request");
    }
    approvalControls.innerHTML = `<span style="font-size:0.82rem;color:#64748b;">No pending approvals.</span>`;
  }

  approveBtn.addEventListener("click", () => resolveApproval("approved"));
  rejectBtn.addEventListener("click", () => resolveApproval("rejected"));

  // Modal Logic (Create Agent & Review Action)
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function openModal(title, htmlContent) {
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    modalBackdrop.classList.remove("hidden");
  }

  closeModalBtn.addEventListener("click", () => modalBackdrop.classList.add("hidden"));
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) modalBackdrop.classList.add("hidden");
  });

  document.getElementById("reviewActionBtn").addEventListener("click", () => {
    openModal(
      "Sandbox Execution Review",
      `<p style="margin-bottom:10px;"><strong>Agent:</strong> Coding Agent</p>
       <p style="margin-bottom:10px;"><strong>Command:</strong> <code>pytest tests/test_api.py</code></p>
       <p style="margin-bottom:10px;"><strong>Isolation:</strong> Docker Sandbox (No network, 512MB RAM cap, 30s timeout)</p>
       <p style="color:#64748b;font-size:0.82rem;">Approve only if you trust the generated test suite.</p>`
    );
  });

  document.getElementById("createAgentBtn").addEventListener("click", () => {
    openModal(
      "Quick Create Agent",
      `<div style="display:flex;flex-direction:column;gap:10px;">
        <input id="newAgentName" type="text" placeholder="Agent Name (e.g., Security Auditor)" style="padding:9px;border:1px solid #cbd5e1;border-radius:8px;" />
        <input id="newAgentRole" type="text" placeholder="Role / Specialty" style="padding:9px;border:1px solid #cbd5e1;border-radius:8px;" />
        <button id="saveQuickAgent" class="btn-primary" style="margin-top:6px;">Save Agent</button>
      </div>`
    );

    document.getElementById("saveQuickAgent").addEventListener("click", () => {
      const name = document.getElementById("newAgentName").value.trim();
      if (name) {
        const current = parseInt(document.getElementById("activeAgentsCount").textContent, 10);
        document.getElementById("activeAgentsCount").textContent = String(current + 1).padStart(2, "0");
        appendLog("System", `Created new agent: ${name}`);
        modalBackdrop.classList.add("hidden");
      }
    });
  });

  // Helper to Append Live Logs
  function appendLog(agent, message) {
    const logFeed = document.getElementById("logFeed");
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:`;
    const row = document.createElement("div");
    row.className = "log-line";
    row.innerHTML = `<span class="log-time">${timeStr}</span> <span class="log-agent">[${agent}]</span> ${message}`;
    logFeed.appendChild(row);
    logFeed.scrollTop = logFeed.scrollHeight;
  }
});