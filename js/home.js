/**
 * MIRVIKA JEWELLERS — HOME PAGE
 * Renders bestsellers, quiz, gift mode logic.
 */

// ============================================================
// BESTSELLERS
// ============================================================

function renderBestsellers() {
  const grid = document.getElementById('bestsellers-grid');
  if (!grid) return;

  const products = getBestsellers().slice(0, 4);
  grid.innerHTML = products.map(p => buildProductCard(p)).join('');

  // Re-init reveal observers for new elements
  initReveal();
}

// ============================================================
// FIND YOUR JEWELLERY QUIZ
// ============================================================

const quizAnswers = { occasion: null, style: null, budget: null };

function initQuiz() {
  document.querySelectorAll('.quiz-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const step = parseInt(opt.dataset.step, 10);
      const value = opt.dataset.value;

      // Deselect siblings
      opt.closest('.quiz-options').querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');

      // Store answer
      if (step === 0) quizAnswers.occasion = value;
      if (step === 1) quizAnswers.style    = value;
      if (step === 2) quizAnswers.budget   = value;

      // Show next button
      const nextBtn   = document.getElementById(`quiz-next-${step}`);
      const finishBtn = document.getElementById('quiz-finish-btn');
      if (nextBtn)   nextBtn.style.display   = 'inline-flex';
      if (finishBtn && step === 2) finishBtn.style.display = 'inline-flex';
    });
  });
}

function quizNext(step) {
  const currentStep = document.getElementById(`quiz-step-${step}`);
  const nextStep    = document.getElementById(`quiz-step-${step + 1}`);
  if (!nextStep) return;

  currentStep.classList.remove('active');
  nextStep.classList.add('active');

  // Update dots
  document.getElementById(`dot-${step}`)?.classList.remove('active');
  document.getElementById(`dot-${step + 1}`)?.classList.add('active');
}

function quizFinish() {
  const step2 = document.getElementById('quiz-step-2');
  const results = document.getElementById('quiz-step-results');
  if (!step2 || !results) return;

  step2.classList.remove('active');
  results.classList.add('active');

  const recommended = getRecommendations(quizAnswers);
  const grid = document.getElementById('quiz-results-grid');
  if (grid) {
    if (recommended.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;font-family:var(--font-serif);font-style:italic;color:rgba(255,255,255,0.6)">We're still curating pieces in your range. <a href="shop.html?cat=all" style="color:var(--champagne);text-decoration:underline">Browse all pieces.</a></div>`;
    } else {
      grid.innerHTML = recommended.map(p => `
        <div style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:var(--radius-lg);overflow:hidden;cursor:pointer" onclick="window.location.href='product.html?id=${p.id}'">
          <img src="${p.images[0]}" alt="${p.name}" style="width:100%;aspect-ratio:1;object-fit:cover" loading="lazy">
          <div style="padding:var(--space-3) var(--space-4)">
            <div style="font-size:var(--text-xs);color:var(--champagne);letter-spacing:0.15em;text-transform:uppercase;margin-bottom:4px">${p.category}</div>
            <div style="font-family:var(--font-serif);color:var(--ivory);font-size:var(--text-md)">${p.name}</div>
            <div style="font-family:var(--font-serif);color:rgba(255,255,255,0.6);font-size:var(--text-sm);margin-top:4px">${formatPrice(p.price)}</div>
          </div>
        </div>
      `).join('');
    }
  }
}

function quizReset() {
  quizAnswers.occasion = quizAnswers.style = quizAnswers.budget = null;
  // Reset all steps
  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.getElementById('quiz-step-0').classList.add('active');
  document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
  document.querySelectorAll('[id^="quiz-next-"]').forEach(b => b.style.display = 'none');
  document.getElementById('quiz-finish-btn').style.display = 'none';
  document.querySelectorAll('.quiz-dot').forEach((d, i) => d.classList.toggle('active', i === 0));
}

// ============================================================
// GIFT MODE
// ============================================================

let _selectedGiftOccasion = null;
let _selectedBudget = null;

function selectGiftOccasion(el, occasion) {
  document.querySelectorAll('.gift-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  _selectedGiftOccasion = occasion;
  renderGiftProducts();
}

function initGiftBudget() {
  document.querySelectorAll('.gift-budget-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gift-budget-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      _selectedBudget = btn.dataset.budget;
      renderGiftProducts();
    });
  });
}

function renderGiftProducts() {
  if (!_selectedGiftOccasion && !_selectedBudget) return;

  const results = getRecommendations({
    occasion: _selectedGiftOccasion,
    style: null,
    budget: _selectedBudget,
  });

  const grid = document.getElementById('gift-products-grid');
  const cta  = document.getElementById('gift-cta');
  if (!grid) return;

  grid.style.display = 'grid';
  if (cta) cta.style.display = 'block';

  grid.innerHTML = results.slice(0, 4).map(p => buildProductCard(p)).join('');
  initReveal();
}

// ============================================================
// Init
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  renderBestsellers();
  initQuiz();
  initGiftBudget();
});
