// Commandes LaTeX proposées à la complétion : [nom, texte inséré, aperçu (facultatif)].
// Le texte inséré peut contenir des accolades vides : le curseur se place dans la première.
const greek = 'alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi pi varpi rho varrho sigma varsigma tau upsilon phi varphi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Upsilon Phi Psi Omega'.split(' ');
const funcs = 'sin cos tan cot sec csc arcsin arccos arctan sinh cosh tanh ln log lg exp lim limsup liminf max min sup inf det dim ker deg gcd arg hom Pr'.split(' ');
const bigops = 'sum prod coprod int iint iiint oint bigcup bigcap bigoplus bigotimes bigvee bigwedge bigsqcup'.split(' ');
const rels = 'leq geq neq equiv approx sim simeq cong propto subset subseteq supset supseteq subsetneq in notin ni mid nmid parallel perp le ge ne ll gg prec succ preceq succeq models vdash dashv'.split(' ');
const arrows = 'to rightarrow leftarrow leftrightarrow Rightarrow Leftarrow Leftrightarrow mapsto longrightarrow longleftarrow Longrightarrow Longleftarrow longmapsto iff implies impliedby uparrow downarrow updownarrow Uparrow Downarrow hookrightarrow hookleftarrow nearrow searrow swarrow nwarrow rightharpoonup leftharpoonup'.split(' ');
const symbols = 'infty partial nabla forall exists nexists emptyset varnothing neg lnot land lor wedge vee cap cup setminus times div cdot pm mp circ bullet star ast oplus ominus otimes odot ldots cdots vdots ddots dots prime hbar ell Re Im aleph angle triangle square Box diamond Diamond top bot therefore because dagger ddagger S P copyright degree checkmark'.split(' ');
const structs = [
  ['frac', '\\frac{}{}', '\\frac{a}{b}'], ['dfrac', '\\dfrac{}{}', '\\dfrac{a}{b}'], ['tfrac', '\\tfrac{}{}', '\\tfrac{a}{b}'], ['binom', '\\binom{}{}', '\\binom{n}{k}'],
  ['sqrt', '\\sqrt{}', '\\sqrt{x}'], ['sqrt[n]', '\\sqrt[]{}', '\\sqrt[n]{x}'],
  ['overline', '\\overline{}', '\\overline{x}'], ['underline', '\\underline{}', '\\underline{x}'],
  ['hat', '\\hat{}', '\\hat{x}'], ['bar', '\\bar{}', '\\bar{x}'], ['vec', '\\vec{}', '\\vec{v}'], ['tilde', '\\tilde{}', '\\tilde{x}'], ['dot', '\\dot{}', '\\dot{x}'], ['ddot', '\\ddot{}', '\\ddot{x}'],
  ['widehat', '\\widehat{}', '\\widehat{xy}'], ['widetilde', '\\widetilde{}', '\\widetilde{xy}'], ['overrightarrow', '\\overrightarrow{}', '\\overrightarrow{AB}'],
  ['overbrace', '\\overbrace{}^{}', '\\overbrace{abc}^{n}'], ['underbrace', '\\underbrace{}_{}', '\\underbrace{abc}_{n}'],
  ['overset', '\\overset{}{}', '\\overset{?}{=}'], ['underset', '\\underset{}{}', '\\underset{n}{\\max}'], ['stackrel', '\\stackrel{}{}', '\\stackrel{def}{=}'],
  ['mathbb', '\\mathbb{}', '\\mathbb{R}'], ['mathbf', '\\mathbf{}', '\\mathbf{v}'], ['mathcal', '\\mathcal{}', '\\mathcal{F}'], ['mathrm', '\\mathrm{}', '\\mathrm{d}x'], ['mathit', '\\mathit{}', '\\mathit{abc}'],
  ['mathsf', '\\mathsf{}', '\\mathsf{A}'], ['mathtt', '\\mathtt{}', '\\mathtt{x}'], ['mathfrak', '\\mathfrak{}', '\\mathfrak{g}'], ['mathscr', '\\mathscr{}', '\\mathscr{L}'], ['boldsymbol', '\\boldsymbol{}', '\\boldsymbol{\\alpha}'],
  ['text', '\\text{}', '\\text{texte}'], ['textbf', '\\textbf{}', '\\textbf{gras}'], ['textit', '\\textit{}', '\\textit{ital}'], ['operatorname', '\\operatorname{}', '\\operatorname{Ker}'],
  ['left(', '\\left( \\right)', '\\left( \\tfrac{a}{b} \\right)'], ['left[', '\\left[ \\right]', '\\left[ \\tfrac{a}{b} \\right]'], ['left\\{', '\\left\\{ \\right\\}', '\\left\\{ \\tfrac{a}{b} \\right\\}'], ['left|', '\\left| \\right|', '\\left| \\tfrac{a}{b} \\right|'],
  ['langle', '\\langle', '\\langle'], ['rangle', '\\rangle', '\\rangle'], ['lfloor', '\\lfloor', '\\lfloor'], ['rfloor', '\\rfloor', '\\rfloor'], ['lceil', '\\lceil', '\\lceil'], ['rceil', '\\rceil', '\\rceil'], ['lvert', '\\lvert', '\\lvert'], ['rvert', '\\rvert', '\\rvert'], ['|', '\\|', '\\|'],
  ['quad', '\\quad', 'a\\quad b'], ['qquad', '\\qquad', 'a\\qquad b'], [',', '\\,', 'a\\,b'], [';', '\;', 'a\;b'], ['!', '\\!', 'a\\!b'],
  ['displaystyle', '\\displaystyle', '\\displaystyle\\sum_{i}'], ['textstyle', '\\textstyle', '\\textstyle\\sum_{i}'],
  ['cancel', '\\cancel{}', '\\cancel{x}'], ['boxed', '\\boxed{}', '\\boxed{x}'], ['textcolor', '\\textcolor{}{}', '\\textcolor{red}{x}'], ['color', '\\color{}', '\\color{red}x'], ['not', '\\not', '\\not='], ['substack', '\\substack{}', '\\substack{a\\\\b}'],
  ['sum_', '\\sum_{}^{}', '\\sum_{i=1}^{n}'], ['prod_', '\\prod_{}^{}', '\\prod_{i=1}^{n}'], ['int_', '\\int_{}^{}', '\\int_{a}^{b}'], ['lim_', '\\lim_{}', '\\lim_{x\\to 0}'],
  ['begin{pmatrix}', '\\begin{pmatrix}  \\end{pmatrix}', '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}'], ['begin{bmatrix}', '\\begin{bmatrix}  \\end{bmatrix}', '\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}'],
  ['begin{vmatrix}', '\\begin{vmatrix}  \\end{vmatrix}', '\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}'], ['begin{matrix}', '\\begin{matrix}  \\end{matrix}', '\\begin{matrix} a & b \\\\ c & d \\end{matrix}'],
  ['begin{cases}', '\\begin{cases}  \\end{cases}', '\\begin{cases} a & x>0 \\\\ b & x\\le 0 \\end{cases}'], ['begin{aligned}', '\\begin{aligned}  \\end{aligned}', '\\begin{aligned} a &= b \\\\ c &= d \\end{aligned}'],
  ['begin{array}', '\\begin{array}{}  \\end{array}', '\\begin{array}{cc} a & b \\\\ c & d \\end{array}'], ['begin{prooftree}', '\\begin{prooftree}\n\\AxiomC{}\n\\UnaryInfC{}\n\\end{prooftree}', '\\dfrac{A}{B}'],
  ['AxiomC', '\\AxiomC{}', 'A'], ['UnaryInfC', '\\UnaryInfC{}', '\\dfrac{A}{B}'], ['BinaryInfC', '\\BinaryInfC{}', '\\dfrac{A\\quad B}{C}'], ['RightLabel', '\\RightLabel{}', '\\scriptstyle(R)'],
  ['ce', '\\ce{}', '\\text{H}_2\\text{O}'],
];
const simple = (names, previewer) => names.map((n) => [n, '\\' + n, previewer ? previewer(n) : '\\' + n]);
export const LATEX_COMMANDS = [
  ...simple(greek),
  ...simple(funcs, (n) => '\\' + n + ' x'),
  ...simple(bigops, (n) => '\\' + n + '_{i}'),
  ...simple(rels, (n) => 'a \\' + n + ' b'),
  ...simple(arrows, (n) => 'a \\' + n + ' b'),
  ...simple(symbols),
  ...structs,
];

// Macros définies par le préambule : \newcommand{\nom}, \providecommand, \def\nom, \DeclareMathOperator{\nom}.
export function preambleCommands(preamble) {
  const out = [];
  const seen = new Set();
  const re = /\\(?:(?:re)?newcommand|providecommand|DeclareMathOperator\*?)\s*\{?\\([A-Za-z@]+)\}?|\\(?:g|e)?def\s*\\([A-Za-z@]+)/g;
  let m;
  while ((m = re.exec(preamble || ''))) {
    const name = m[1] || m[2];
    if (!name || seen.has(name)) continue;
    seen.add(name);
    // Nombre d'arguments déclaré : \newcommand{\nom}[2]{…}
    const argm = new RegExp('\\\\' + name + '\\}?\\s*\\[(\\d)\\]').exec(preamble);
    const n = argm ? Number(argm[1]) : 0;
    // Aperçu : les arguments sont remplis avec a, b, c…
    const sample = Array.from({ length: n }, (_, i) => '{' + 'abcdefghi'[i] + '}').join('');
    out.push([name, '\\' + name + '{}'.repeat(n), '\\' + name + sample]);
  }
  return out;
}
