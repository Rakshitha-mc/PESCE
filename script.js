(() => {
  const DEPARTMENT_DETAILS = {
    cse: {
      badge: "CSE • Established 1983",
      title: "Department of Computer Science & Engineering",
      desc: "Pioneering computing education at PESCE Mandya with autonomous industry-aligned coursework and active research.",
      programs: "B.E. in Computer Science & Engineering | M.Tech | Ph.D. Research Centre (VTU)",
      labs: [
        "Data Structures, Algorithms & Systems Programming Lab",
        "Cloud Computing, Virtualization & Distributed Systems Lab",
        "Cybersecurity, Networking & Full-Stack Development Studio",
      ],
    },
    aiml: {
      badge: "CSE (AI & ML)",
      title: "Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
      desc: "Focused on intelligent algorithms, statistical modeling, and ethical AI engineering.",
      programs: "B.E. in CSE (Artificial Intelligence & Machine Learning)",
      labs: [
        "Machine Learning & Deep Neural Networks Compute Lab",
        "Natural Language Processing & Computer Vision Workspace",
        "Big Data Analytics & Applied Python Engineering Lab",
      ],
    },
    ise: {
      badge: "ISE",
      title: "Department of Information Science & Engineering",
      desc: "Blending software engineering rigor with enterprise data management and connected systems.",
      programs: "B.E. in Information Science & Engineering | Ph.D. Research Centre",
      labs: [
        "Enterprise Database & Information Systems Lab",
        "Internet of Things (IoT) & Edge Computing Lab",
        "Web Engineering & Software Testing Studio",
      ],
    },
    ece: {
      badge: "ECE",
      title: "Department of Electronics & Communication Engineering",
      desc: "Developing hardware and communication engineers skilled in silicon design, embedded control, and RF systems.",
      programs: "B.E. in ECE | M.Tech (VLSI & Embedded Systems) | Ph.D. Research Centre",
      labs: [
        "VLSI Design & HDL Verification Lab",
        "Embedded Microcontrollers & Real-Time Systems Lab",
        "Digital Signal Processing & Microwave Communication Lab",
      ],
    },
    eee: {
      badge: "EEE • Established 1962",
      title: "Department of Electrical & Electronics Engineering",
      desc: "One of PESCE's founding departments, advancing power engineering, renewables, and industrial automation.",
      programs: "B.E. in Electrical & Electronics Engineering | Ph.D. Research Centre",
      labs: [
        "High Voltage, Power Systems & Relay Protection Lab",
        "Electrical Machines, Power Electronics & Drives Lab",
        "Renewable Energy & Smart Microgrid Simulation Lab",
      ],
    },
    me: {
      badge: "ME • Founding Branch",
      title: "Department of Mechanical Engineering",
      desc: "Strengthening design, thermal, and manufacturing capabilities with modern CAD/CAM and testing equipment.",
      programs: "B.E. in Mechanical Engineering | M.Tech | Ph.D. Research Centre",
      labs: [
        "CAD / CAM, Finite Element Analysis & Robotics Lab",
        "Heat Transfer, IC Engines & Fluid Mechanics Lab",
        "Metallurgy, Metrology & Advanced Manufacturing Workshop",
      ],
    },
    ce: {
      badge: "CIVIL • Established 1962",
      title: "Department of Civil Engineering",
      desc: "Founding department shaping resilient infrastructure, water resources, and sustainable urban construction.",
      programs: "B.E. in Civil Engineering | M.Tech | Ph.D. Research Centre",
      labs: [
        "Structural Engineering & Concrete Testing Lab",
        "Geotechnical, Surveying & Highway Materials Lab",
        "Environmental & Water Quality Engineering Lab",
      ],
    },
    mca: {
      badge: "MCA • Postgraduate",
      title: "Department of Master of Computer Applications",
      desc: "Equipping postgraduates for software engineering, cloud architecture, and enterprise IT leadership.",
      programs: "MCA (Master of Computer Applications)",
      labs: [
        "Enterprise Java, Web & Mobile Application Development Lab",
        "Cloud Services, DevOps & Database Administration Lab",
      ],
    },
    mba: {
      badge: "MBA • Postgraduate",
      title: "Department of Management Studies",
      desc: "Blending analytical business acumen with leadership, finance, marketing, and operations strategy.",
      programs: "MBA (Master of Business Administration)",
      labs: [
        "Business Analytics & Financial Modeling Studio",
        "Case-Method Seminar Hall & Corporate Mentorship Cell",
      ],
    },
    bsh: {
      badge: "Basic Sciences & Humanities",
      title: "Departments of Physics, Chemistry & Mathematics",
      desc: "Providing strong scientific and analytical foundations alongside VTU-approved research programs.",
      programs: "First-Year Engineering Foundation | Ph.D. Research Centres",
      labs: [
        "Applied Engineering Physics & Optics Lab",
        "Engineering Chemistry & Materials Characterization Lab",
        "Applied Mathematics & Computational Modeling Support",
      ],
    },
  };

  // Current year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Department category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const deptCards = document.querySelectorAll(".dept-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      deptCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        card.hidden = filter !== "all" && !categories.includes(filter);
      });
    });
  });

  // Notices filter
  const noticeButtons = document.querySelectorAll(".notice-btn");
  const noticeCards = document.querySelectorAll(".notice-card");
  noticeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-notice-filter");
      noticeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      noticeCards.forEach((card) => {
        const category = card.getAttribute("data-notice");
        card.hidden = filter !== "all" && category !== filter;
      });
    });
  });

  // Modal helpers
  function openModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Department detail modal
  const deptModal = document.getElementById("deptModal");
  const closeDeptModal = document.getElementById("closeDeptModal");
  const deptEnquireBtn = document.getElementById("deptEnquireBtn");
  let activeDeptTitle = "";

  document.querySelectorAll("[data-dept-detail]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const key = trigger.getAttribute("data-dept-detail");
      const info = DEPARTMENT_DETAILS[key];
      if (!info) return;

      activeDeptTitle = info.title;
      document.getElementById("deptModalBadge").textContent = info.badge;
      document.getElementById("deptModalTitle").textContent = info.title;
      document.getElementById("deptModalDesc").textContent = info.desc;
      document.getElementById("deptModalPrograms").textContent = info.programs;

      const labsList = document.getElementById("deptModalLabs");
      labsList.innerHTML = "";
      info.labs.forEach((lab) => {
        const li = document.createElement("li");
        li.textContent = lab;
        labsList.appendChild(li);
      });

      openModal(deptModal);
    });
  });

  if (closeDeptModal) {
    closeDeptModal.addEventListener("click", () => closeModal(deptModal));
  }

  // Enquiry modal
  const enquiryModal = document.getElementById("enquiryModal");
  const closeEnquiryModal = document.getElementById("closeEnquiryModal");
  const modalInterestInput = document.getElementById("mInterest");

  document.querySelectorAll("[data-open-enquiry]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (mainNav) {
        mainNav.classList.remove("open");
      }
      openModal(enquiryModal);
    });
  });

  if (deptEnquireBtn) {
    deptEnquireBtn.addEventListener("click", () => {
      closeModal(deptModal);
      if (modalInterestInput && activeDeptTitle) {
        modalInterestInput.value = activeDeptTitle;
      }
      openModal(enquiryModal);
    });
  }

  if (closeEnquiryModal) {
    closeEnquiryModal.addEventListener("click", () => closeModal(enquiryModal));
  }

  [deptModal, enquiryModal].forEach((overlay) => {
    if (!overlay) return;
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal(deptModal);
      closeModal(enquiryModal);
    }
  });

  // Enquiry form validation & submission simulation
  function wireEnquiryForm(formId, feedbackId) {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").replace(/\s+/g, "");

      if (name.length < 2) {
        feedback.textContent = "Please enter your full name.";
        feedback.className = "form-feedback error";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = "Please enter a valid email address.";
        feedback.className = "form-feedback error";
        return;
      }

      if (phone.length < 10) {
        feedback.textContent = "Please enter a valid 10-digit phone number.";
        feedback.className = "form-feedback error";
        return;
      }

      feedback.textContent = `Thank you, ${name}! Your PESCE Mandya enquiry has been recorded.`;
      feedback.className = "form-feedback success";
      form.reset();
    });
  }

  wireEnquiryForm("inlineEnquiryForm", "inlineFormFeedback");
  wireEnquiryForm("modalEnquiryForm", "modalFormFeedback");
})();
