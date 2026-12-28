const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#navigation");
const navLinks = document.querySelectorAll("#navigation a");
const registrationModal = document.querySelector("#registration-modal");
const openModalButton = document.querySelector("#open-modal");
const heroButton = document.querySelector("#hero-open-modal");
const buttonsPlans = document.querySelectorAll("[data-plan]");
const closeModal = document.querySelector("#close-modal");
const form = document.querySelector("#registration-form");
const faqList = document.querySelectorAll(".faq-button");
const answers = document.querySelectorAll(".faq-answer");
const backToTopButton = document.querySelector("#back-to-top");

let lastFocusedElement = null;

// Abrir Menu Hamburguer

const openMenu = () => {
  navigation.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", "false");

  if (navigation.classList.contains("active")) {
    menuToggle.setAttribute("aria-expanded", "true");
  }
};

// Fechar Menu Hamburguer

const closeMenu = () => {
  navLinks.forEach((a) => {
    a.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
};
closeMenu();

menuToggle.addEventListener("click", openMenu);

// Abrir Modal Formulário

const showModal = (e) => {
  registrationModal.classList.add("active");
  lastFocusedElement = e.currentTarget;
  registrationModal.setAttribute("aria-hidden", "false");
  registrationModal.removeAttribute("inert");
  form.querySelector("#name").focus();
};

openModalButton.addEventListener("click", showModal);
heroButton.addEventListener("click", showModal);

buttonsPlans.forEach((i) => {
  i.addEventListener("click", showModal);

  const selectPlan = (e) => {
    const selectedPlan = e.currentTarget.getAttribute("data-plan");
    const planSelect = document.querySelector("#plan");
    planSelect.value = selectedPlan;
  };

  i.addEventListener("click", selectPlan);
});

// Fechar Modal Formulário botão

const hideModal = () => {
  if (lastFocusedElement !== null) {
    lastFocusedElement.focus();
  }
  registrationModal.classList.remove("active");
  registrationModal.setAttribute("aria-hidden", "true");
  registrationModal.setAttribute("inert", "true");
};

// Fechar Modal Formulário com ESC

const hideModalOnEscape = (e) => {
  if (e.key === "Escape" && registrationModal.classList.contains("active")) {
    hideModal();
  }
};

// Fechar Modal Formulário fora do Modal

const hideModalOnOutsideClick = (e) => {
  if (e.target === registrationModal) {
    hideModal();
  }
};

document.addEventListener("keydown", hideModalOnEscape);
document.addEventListener("click", hideModalOnOutsideClick);
closeModal.addEventListener("click", hideModal);

// Verificação do Formulário

const validateForm = (e) => {
  e.preventDefault();
  const fullName = document.querySelector("#name").value.trim();
  const telephone = document.querySelector("#phone").value.trim();
  const selectedPlan = document.querySelector("#plan").value;

  const nameError = document.querySelector("#name-error");
  const phoneError = document.querySelector("#phone-error");
  const planError = document.querySelector("#plan-error");

  const phonePattern = /^\([0-9]{2}\) [0-9]{4,5}-[0-9]{4}$/;
  const isPhoneValid = phonePattern.test(telephone);

  const validMessage = document.querySelector("#form-message");

  nameError.textContent = "";
  phoneError.textContent = "";
  planError.textContent = "";
  nameError.classList.remove("field-error");
  phoneError.classList.remove("field-error");
  planError.classList.remove("field-error");

  if (fullName === "") {
    nameError.textContent = "Preencha o seu Nome Completo";
    nameError.classList.add("field-error");
  }
  if (telephone === "" || isPhoneValid !== true) {
    phoneError.textContent = "Digite um telefone válido. Ex.: (51) 99999-9999";
    phoneError.classList.add("field-error");
  }
  if (selectedPlan === "") {
    planError.textContent = "Escolha seu Plano";
    planError.classList.add("field-error");
  }

  if (
    fullName === "" ||
    telephone === "" ||
    selectedPlan === "" ||
    isPhoneValid === false
  ) {
    return;
  } else {
    validMessage.textContent = "Formulário enviado com sucesso";

    setTimeout(() => {
      completeFormSubmission();
    }, 5000);
  }

  // Envio do Formulário e limpeza dos campos

  function completeFormSubmission() {
    hideModal();
    document.querySelector("#name").value = "";
    document.querySelector("#phone").value = "";
    document.querySelector("#plan").value = "";

    validMessage.textContent = "";
  }
};

form.addEventListener("submit", validateForm);

// Accordion FAQ
answers[0].removeAttribute("hidden");
faqList[0].setAttribute("aria-expanded", "true");

faqList.forEach((question, index) => {
  const toggleFaq = () => {
    faqList.forEach((i) => {
      i.setAttribute("aria-expanded", "false");
    });
    const isHidden = answers[index].hasAttribute("hidden");

    answers.forEach((answer) => {
      answer.setAttribute("hidden", "");
    });
    if (isHidden) {
      answers[index].removeAttribute("hidden");
      question.setAttribute("aria-expanded", "true");
    }
  };

  question.addEventListener("click", toggleFaq);
});

// Scroll do usuario e botão de voltar ao topo

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTopButton.classList.add("visible");
  } else {
    backToTopButton.classList.remove("visible");
  }
});

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
backToTopButton.addEventListener("click", scrollToTop);
