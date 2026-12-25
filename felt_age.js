/* First tab: "What is your felt age?" A person answers 26 questions and sees a predicted felt age.
   Answers are kept in memory only. They are never written to the address, saved or sent. */
(() => {
  // The 2014 felt-age formula.
  // The intercept includes the four predictors that are not asked, set to their 2014 averages.
  const FORMULA = {
    intercept: 19.947798466079, age: 0.798160479414699,
    aging: -2.68142854984353, openness: -1.87407322961419, extraversion: -0.736621864675129, symptoms: 0.7631704475733,
    healthNotGood: 0.674790313757203, yesterdayNotGood: 0.569793126904722, notSatisfied: 0.970429591716339,
    expectedIntercept: 0.398788195231, expectedPerYear: 0.847183761873
  };
  const REVERSED = [1, 3, 7, 8];
  const EXTRAVERSION = ['outgoing', 'friendly', 'lively', 'active', 'talkative'];
  const OPENNESS = ['creative', 'imaginative', 'intelligent', 'curious', 'broad-minded', 'sophisticated', 'adventurous'];

  // Every answer in "a" is its position in the questionnaire, starting at 1.
  function estimate(age, a) {
    const mean = x => x.reduce((s, v) => s + v, 0) / x.length;
    const aging = mean([1, 2, 3, 4, 5, 6, 7, 8].map(i => REVERSED.includes(i) ? 7 - a['aging' + i] : a['aging' + i]));
    const trait = words => mean(words.map(w => 5 - a[w]));       // 4 = a lot, 1 = not at all
    const symptoms = mean([a.tired, a.stressed, a.pain]);
    const poor = v => v >= 4 ? 1 : 0;                            // the last two of five answers
    const f = FORMULA;
    return {
      predicted: f.intercept + f.age * age + f.aging * aging + f.openness * trait(OPENNESS) + f.extraversion * trait(EXTRAVERSION)
        + f.symptoms * symptoms + f.healthNotGood * poor(a.health) + f.yesterdayNotGood * poor(a.health_yesterday) + f.notSatisfied * poor(a.satisfied),
      expected: f.expectedIntercept + f.expectedPerYear * age
    };
  }

  const AGREE = ['Strongly disagree', 'Somewhat disagree', 'Slightly disagree', 'Slightly agree', 'Somewhat agree', 'Strongly agree'];
  const WELL = ['A lot', 'Some', 'A little', 'Not at all'];
  const RATE = ['Excellent', 'Very good', 'Good', 'Fair', 'Poor'];
  const FEEL = ['Not at all', 'A little', 'Somewhat', 'Quite a bit', 'Very'];
  const GROUPS = [
    {title: 'Your health', hint: '', items: [
      ['health', 'Would you say your health is excellent, very good, good, fair, or poor?', RATE],
      ['satisfied', 'Thinking about your life right now, how satisfied are you with your health?', ['Completely satisfied', 'Very satisfied', 'Somewhat satisfied', 'Not very satisfied', 'Not at all satisfied']]]},
    {title: 'Getting older', hint: 'How much do you agree or disagree with each statement for you personally?', items: [
      ['aging1', 'Things keep getting worse as I get older.', AGREE],
      ['aging2', 'I have as much pep as I did last year.', AGREE],
      ['aging3', 'The older I get, the more useless I feel.', AGREE],
      ['aging4', 'I am as happy now as I was when I was younger.', AGREE],
      ['aging5', 'As I get older, things are better than I thought they would be.', AGREE],
      ['aging6', 'So far, I am satisfied with the way that I am aging.', AGREE],
      ['aging7', 'The older I get, the more I have had to stop doing things that I liked.', AGREE],
      ['aging8', 'Getting older has brought with it many things that I do not like.', AGREE]]},
    {title: 'What you are like', hint: 'How well does each word describe you?', items:
      ['outgoing', 'friendly', 'lively', 'creative', 'imaginative', 'intelligent', 'curious', 'active', 'broad-minded', 'talkative', 'sophisticated', 'adventurous']
        .map(w => [w, w[0].toUpperCase() + w.slice(1), WELL])},
    {title: 'Yesterday', hint: 'Please think about yesterday, from the morning until the end of the day.', items: [
      ['tired', 'Yesterday, did you feel tired?', FEEL],
      ['stressed', 'Yesterday, did you feel stressed?', FEEL],
      ['pain', 'Yesterday, did you feel any pain?', ['None', 'A little', 'Some', 'Quite a bit', 'A lot']],
      ['health_yesterday', 'How was your health yesterday?', RATE]]}
  ];
  const QUESTIONS = GROUPS.flatMap(g => g.items.map(i => i[0]));

  // Kept while the page is open, so that the answers are still there after visiting another tab.
  let saved = {answers: {}, age: '', felt: '', shown: false};

  // The sentences under the number. "typical" is the value on the 2014 line for that age.
  function meaning(age, predicted, typical, exact) {
    const gap = Math.abs(predicted - typical), side = predicted < age ? 'younger than' : predicted > age ? 'older than' : 'the same as';
    return `Your answers are like those of people who feel about ${predicted}. That is ${side} your age, ${age}. People aged ${age} typically feel about ${typical}, so your result is ` + (Math.abs(exact) < 1
      ? 'close to what is typical for your age.'
      : `about ${gap} ${gap === 1 ? 'year' : 'years'} ${exact > 0 ? 'older' : 'younger'} than is typical for your age.`);
  }

  // Rows of ages on one scale. The marked row is the predicted felt age.
  function chart(rows) {
    const ages = rows.map(r => r[1]), low = Math.floor((Math.min(...ages) - 3) / 10) * 10, high = Math.ceil((Math.max(...ages) + 3) / 10) * 10;
    return `<div class="fa-chart">${rows.map(([name, age, main]) => `<div class="fa-row${main ? ' fa-main' : ''}"><span>${name}</span><strong>${age}</strong><div class="fa-track"><i style="left:${100 * (age - low) / (high - low)}%"></i></div></div>`).join('')}<div class="fa-ends"><span>${low} years</span><span>${high} years</span></div></div>`;
  }
  const rowsFor = (names, age, felt, predicted, expected) => [[names[0], age], ...(felt ? [[names[1], felt]] : []), ['Predicted felt age', predicted, true], [`Typical at age ${age}`, expected]];

  const question = ([id, text, options]) => `<fieldset class="fa-question" id="fa-q-${id}"><legend>${text}</legend><div class="fa-options fa-options-${options.length}">${options.map((o, i) =>
    `<div><input type="radio" name="fa-${id}" id="fa-${id}-${i + 1}" value="${i + 1}" data-question="${id}" ${saved.answers[id] === i + 1 ? 'checked' : ''}><label for="fa-${id}-${i + 1}">${o}</label></div>`).join('')}</div></fieldset>`;

  function markup() {
    return `<header class="view-heading"><h1>What is your felt age?</h1>
      <p class="lede">People in our study felt about 10 years younger than they were, on average. Answer 26 questions to see an estimate of the age you feel, and how it compares with what is typical for people your age.</p>
      <p class="subtle fa-note">It is for people aged 50 to 100. Your answers stay on this device. The estimate uses our finished felt-age model. The other tabs show how we chose the survey variables and planned the measures.</p></header>
    <details class="rationale-overview fa-example"><summary>Example: what a result looks like</summary><div class="journey-graphic">${chart(rowsFor(['Age', 'Age this person says they feel'], 70, 58, 64, 60))}<p>This person’s answers are like those of people who feel about 64. That is younger than their age, 70. People aged 70 typically feel about 60, so the result is about 4 years older than is typical for that age. This is an example, not a real person.</p></div></details>
    <div class="fa-progress"><span id="fa-count"></span><div><i id="fa-fill"></i></div></div>
    <form id="fa-form" novalidate autocomplete="off">
      <section class="journey-graphic fa-group"><h2>Your age</h2>
        <div class="fa-field" id="fa-f-age"><label for="fa-age">How old are you?</label><input id="fa-age" inputmode="numeric" maxlength="3" aria-describedby="fa-e-age"><p class="fa-error" id="fa-e-age" role="alert"></p></div>
        <div class="fa-field" id="fa-f-felt"><label for="fa-felt">Many people feel older or younger than they actually are. What age do you feel?</label><input id="fa-felt" inputmode="numeric" maxlength="3" aria-describedby="fa-h-felt fa-e-felt"><p class="subtle" id="fa-h-felt">You can skip this one. It is shown beside your result but not used in the estimate.</p><p class="fa-error" id="fa-e-felt" role="alert"></p></div>
      </section>
      ${GROUPS.map(g => `<section class="journey-graphic fa-group"><h2>${g.title}</h2>${g.hint ? `<p class="subtle">${g.hint}</p>` : ''}${g.items.map(question).join('')}</section>`).join('')}
      <div class="fa-actions"><button type="submit" class="plain-button active">Show my result</button><p class="fa-error" id="fa-e-all" role="alert"></p></div>
    </form>
    <section class="fa-result" id="fa-result" tabindex="-1" aria-labelledby="fa-result-title" hidden>
      <div class="evidence-panel"><h2 id="fa-result-title">Your predicted felt age</h2><p class="fa-number" id="fa-number"></p><p id="fa-meaning"></p><p id="fa-said"></p><p>This is a rough estimate. It differs from the age people say they feel by 7.6 years on average.</p>
        <div class="fa-actions"><button type="button" class="plain-button" id="fa-change">Change my answers</button><button type="button" class="plain-button" id="fa-reset">Start over</button></div></div>
      <div class="journey-graphic" id="fa-chart"></div>
    </section>
    <section class="inventory fa-about"><h2>About this estimate</h2><div class="fa-facts">
      <article><h3>What it means</h3><p>Higher than typical means you answered like people who feel older than others their age. Lower means you answered like people who feel younger.</p></article>
      <article><h3>What it does not mean</h3><p>This is not medical advice. It does not show how healthy you are, how fast you are aging or how long you will live. Talk to a doctor about any health worries.</p></article>
      <article><h3>How it was made</h3><p>We built the formula from the answers of 3,813 people in 2014 and tested it in 3,704 other people in 2016.</p></article>
      <article><h3>How accurate it is</h3><p>The estimate is off by 7.6 years on average.</p></article>
      <article><h3>Your privacy</h3><p>Your answers stay on your device and are gone when you close the page.</p></article>
      <article><h3>Where the questions come from</h3><p>The Health and Retirement Study, a U.S. survey of older adults. It is sponsored by the National Institute on Aging and conducted by the University of Michigan.</p></article>
    </div></section>`;
  }

  function wire(root) {
    const $ = id => document.getElementById('fa-' + id);
    const age = $('age'), felt = $('felt'), form = $('form'), result = $('result');
    const whole = input => /^\d{1,3}$/.test(input.value.trim()) ? Number(input.value) : NaN;
    const mark = (id, bad) => $(id).classList.toggle('fa-missing', Boolean(bad));
    const goTo = el => el.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});

    function ageError() {
      const n = whole(age);
      if (!age.value.trim()) return 'Please enter your age.';
      if (Number.isNaN(n)) return 'Please enter your age as a whole number, such as 67.';
      if (n < 50) return 'The study was about people aged 50 and older, so this page cannot give a result for younger ages.';
      if (n > 100) return 'This page can only give a result up to age 100.';
      return '';
    }
    function feltError() {
      const n = whole(felt);
      return !felt.value.trim() || (n >= 15 && n <= 120) ? '' : 'Please enter a whole number from 15 to 120, or leave this empty.';
    }
    function progress() {
      const done = QUESTIONS.filter(q => saved.answers[q]).length;
      $('count').textContent = `${done} of ${QUESTIONS.length} answered`;
      $('fill').style.width = 100 * done / QUESTIONS.length + '%';
    }
    function clearErrors() {
      form.querySelectorAll('.fa-error').forEach(el => { el.textContent = ''; });
      form.querySelectorAll('.fa-missing').forEach(el => el.classList.remove('fa-missing'));
    }
    function hideResult() { saved.shown = false; result.hidden = true; }
    function showResult() {
      const years = whole(age), said = felt.value.trim() ? whole(felt) : 0, r = estimate(years, saved.answers);
      const predicted = Math.round(r.predicted), expected = Math.round(r.expected), exact = r.predicted - r.expected;
      $('number').textContent = predicted;
      $('meaning').textContent = meaning(years, predicted, expected, exact);
      $('said').textContent = said ? `You said you feel ${said}. The two numbers can differ, because the estimate does not use that answer.` : '';
      $('said').hidden = !said;
      $('chart').innerHTML = chart(rowsFor(['Your age', 'Age you say you feel'], years, said, predicted, expected));
      result.hidden = false;
      saved.shown = true;
    }

    form.addEventListener('submit', ev => {
      ev.preventDefault();
      clearErrors();
      const wrongAge = ageError(), wrongFelt = feltError(), missing = QUESTIONS.filter(q => !saved.answers[q]);
      $('e-age').textContent = wrongAge; mark('f-age', wrongAge);
      $('e-felt').textContent = wrongFelt; mark('f-felt', wrongFelt);
      missing.forEach(q => mark('q-' + q, true));
      if (wrongAge || wrongFelt || missing.length) {
        hideResult();
        if (missing.length) $('e-all').textContent = `${missing.length} ${missing.length === 1 ? 'question still needs' : 'questions still need'} an answer.`;
        const first = wrongAge ? age : wrongFelt ? felt : $(missing[0] + '-1');
        first.focus({preventScroll: true});
        goTo(first.closest('fieldset,.fa-field'));
        return;
      }
      showResult();
      result.focus({preventScroll: true});
      goTo(result);
    });
    form.addEventListener('change', ev => {
      const q = ev.target.dataset.question;
      if (q) {
        saved.answers[q] = Number(ev.target.value);
        mark('q-' + q, false);
        $('e-all').textContent = '';
        progress();
        if (saved.shown) showResult();
      } else if (ev.target === age && age.value.trim()) {
        const message = ageError();
        $('e-age').textContent = message; mark('f-age', message);
      }
    });
    for (const [key, input] of [['age', age], ['felt', felt]]) input.addEventListener('input', () => {
      saved[key] = input.value;
      $('e-' + key).textContent = ''; mark('f-' + key, false);
      if (saved.shown) { if (ageError() || feltError()) hideResult(); else showResult(); }
    });
    $('change').addEventListener('click', () => goTo(form));
    $('reset').addEventListener('click', () => {
      saved = {answers: {}, age: '', felt: '', shown: false};
      form.querySelectorAll('input[type=radio]').forEach(el => { el.checked = false; });
      age.value = felt.value = '';
      clearErrors(); hideResult(); progress();
      goTo(root); age.focus({preventScroll: true});
    });

    age.value = saved.age; felt.value = saved.felt;
    progress();
    if (saved.shown) showResult();
  }

  window.FELT_AGE_VIEW = {markup, wire, estimate, meaning};
})();
