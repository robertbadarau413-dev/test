// Conținutul paginii: formule, exerciții, rezolvări, capcane.
// Matematica se scrie în LaTeX între $...$ (în rând) sau $$...$$ (pe rând separat).
const t = String.raw;

export const FORMULAS = [
  {
    g: 'Logică',
    items: [
      { id: 'neg-oricare', n: 'Negația lui „orice”', m: t`$$\rceil(\forall x,\ p(x)) \iff \exists x,\ \rceil p(x)$$`,
        w: t`„Orice / toți / fiecare … are proprietatea P” devine „Există (cel puțin) un … care NU are proprietatea P”.` },
      { id: 'neg-exista', n: 'Negația lui „există”', m: t`$$\rceil(\exists x,\ p(x)) \iff \forall x,\ \rceil p(x)$$`,
        w: t`„Există un … cu proprietatea P” devine „Orice … NU are proprietatea P”.` },
      { id: 'tabel', n: 'Tabelul de adevăr', tbl: true,
        w: t`1 = adevărat, 0 = fals. Implicația $p \to q$ e falsă doar când $p = 1$ și $q = 0$. Echivalența $p \leftrightarrow q$ e adevărată când $p$ și $q$ au aceeași valoare.` },
    ],
  },
  {
    g: 'Progresii aritmetice',
    items: [
      { id: 'pa-termen', n: 'Termenul general', m: t`$$a_n = a_1 + (n-1)\,r, \qquad r = a_{n+1} - a_n$$`,
        w: t`Orice termen se scrie cu $a_1$ și $r$. Exemplu: $a_4 = a_1 + 3r$.` },
      { id: 'pa-dif', n: 'Diferența a doi termeni', m: t`$$a_m - a_k = (m-k)\,r$$`,
        w: t`Când știi doi termeni oarecare: $a_{10} - a_4 = 6r$.` },
      { id: 'pa-mijloc', n: 'Trei termeni consecutivi', m: t`$$a,\ b,\ c \text{ în progresie aritmetică} \iff 2b = a + c$$`,
        w: t`Termenul din mijloc este media celorlalți doi.` },
      { id: 'pa-suma', n: 'Suma primilor n termeni', m: t`$$S_n = \frac{(a_1 + a_n)\,n}{2} = \frac{\left[2a_1 + (n-1)\,r\right] n}{2}$$`,
        w: t`Prima formă când știi ultimul termen, a doua când știi doar $a_1$ și $r$.` },
    ],
  },
  {
    g: 'Progresii geometrice',
    items: [
      { id: 'pg-termen', n: 'Termenul general', m: t`$$b_n = b_1 \cdot q^{\,n-1}, \qquad q = \frac{b_{n+1}}{b_n}$$`,
        w: t`Termenii și rația sunt nenuli. Exemplu: $b_5 = b_1 q^4$.` },
      { id: 'pg-raport', n: 'Raportul a doi termeni', m: t`$$\frac{b_m}{b_k} = q^{\,m-k}$$`,
        w: t`Când știi doi termeni oarecare: $\dfrac{b_5}{b_2} = q^3$.` },
      { id: 'pg-mijloc', n: 'Trei termeni consecutivi', m: t`$$a,\ b,\ c \text{ în progresie geometrică} \iff b^2 = a \cdot c$$`,
        w: t`Pătratul termenului din mijloc e produsul vecinilor. La final verifici că niciun termen nu e 0.` },
      { id: 'pg-suma', n: 'Suma primilor n termeni', m: t`$$S_n = b_1 \cdot \frac{q^n - 1}{q - 1} = b_1 \cdot \frac{1 - q^n}{1 - q}, \quad q \neq 1$$`,
        w: t`Pentru $q > 1$ e comodă prima formă, pentru $0 < q < 1$ a doua. Dacă $q = 1$: $S_n = n \cdot b_1$.` },
      { id: 'dobanda', n: 'Dobânda compusă', m: t`$$S_n = S_0 \left(1 + \frac{p}{100}\right)^{n}$$`,
        w: t`$S_0$ = suma depusă, $p\%$ = dobânda pe an, $n$ = numărul de ani. Sumele din fiecare an formează o progresie geometrică cu rația $1 + \frac{p}{100}$.` },
    ],
  },
  {
    g: 'Calcul algebric',
    items: [
      { id: 'puteri', n: 'Puteri', m: t`$$a^m \cdot a^n = a^{m+n}, \quad \frac{a^m}{a^n} = a^{m-n}, \quad a^{-n} = \frac{1}{a^n}, \quad \left(\frac{1}{a}\right)^{n} = a^{-n}$$`,
        w: t`Dacă $a^m = a^n$ (cu $a > 0$, $a \neq 1$), atunci $m = n$. Scrie ambele părți ca puteri ale aceleiași baze.` },
      { id: 'binom', n: 'Pătratul unei sume / diferențe', m: t`$$(a \pm b)^2 = a^2 \pm 2ab + b^2$$`,
        w: t`Nu uita termenul din mijloc $2ab$.` },
      { id: 'patrat', n: 'Egalitatea pătratelor', m: t`$$u^2 = v^2 \iff u = v \ \text{sau}\ u = -v$$`,
        w: t`Așa nu pierzi soluția negativă.` },
      { id: 'grad2', n: 'Ecuația de gradul al II-lea', m: t`$$ax^2 + bx + c = 0: \quad \Delta = b^2 - 4ac, \quad x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$$`,
        w: t`$\Delta > 0$: două soluții; $\Delta = 0$: una; $\Delta < 0$: nicio soluție reală.` },
    ],
  },
  {
    g: 'Geometrie analitică (în reperul xOy)',
    items: [
      { id: 'mijloc', n: 'Mijlocul unui segment', m: t`$$M\left(\frac{x_A + x_B}{2},\ \frac{y_A + y_B}{2}\right)$$`,
        w: t`Coordonatele se adună, apoi se împart la 2.` },
      { id: 'simetric', n: 'Capătul, când știi mijlocul', m: t`$$x_B = 2x_M - x_A, \qquad y_B = 2y_M - y_A$$`,
        w: t`Vine din formula mijlocului, rezolvată după $x_B$ și $y_B$.` },
      { id: 'distanta', n: 'Distanța dintre două puncte', m: t`$$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$`,
        w: t`Diferențele se ridică la pătrat, deci semnul lor nu contează.` },
      { id: 'egal-dist', n: 'Puncte la aceeași distanță', m: t`$$CA = CB \iff CA^2 = CB^2$$`,
        w: t`Lucrezi cu pătratele și scapi de radicali; termenii cu $a^2$ se reduc.` },
      { id: 'panta', n: 'Panta dreptei AB', m: t`$$m_{AB} = \frac{y_B - y_A}{x_B - x_A}, \quad x_A \neq x_B$$`,
        w: t`Aceeași ordine sus și jos: B minus A la ambele.` },
      { id: 'dreapta-panta', n: 'Dreapta prin un punct, cu panta m', m: t`$$y - y_0 = m\,(x - x_0)$$`,
        w: t`Cea mai folosită formulă: ai un punct $(x_0, y_0)$ și panta $m$.` },
      { id: 'dreapta-2p', n: 'Dreapta prin două puncte', m: t`$$\frac{y - y_A}{y_B - y_A} = \frac{x - x_A}{x_B - x_A}$$`,
        w: t`Echivalentă cu: calculezi panta $m_{AB}$, apoi $y - y_A = m_{AB}(x - x_A)$.` },
      { id: 'forme', n: 'Formele ecuației dreptei', m: t`$$y = mx + n \qquad\qquad ax + by + c = 0 \ \Rightarrow\ m = -\frac{a}{b}$$`,
        w: t`În $y = mx + n$, panta e coeficientul lui $x$, iar $n$ e punctul unde dreapta taie axa $Oy$. Ambele forme sunt corecte; scrie forma pe care o cere enunțul.` },
      { id: 'paralel', n: 'Drepte paralele', m: t`$$d_1 \parallel d_2 \iff m_1 = m_2 \ \text{și}\ n_1 \neq n_2$$`,
        w: t`Aceeași pantă, dar nu aceeași dreaptă.` },
      { id: 'coliniare', n: 'Puncte coliniare', m: t`$$A,\ B,\ C \text{ coliniare} \iff m_{AB} = m_{AC}$$`,
        w: t`Dacă pantele de la A spre B și de la A spre C sunt egale, punctele sunt pe aceeași dreaptă.` },
      { id: 'pe-dreapta', n: 'Punct pe dreaptă', m: t`$$P(x_0, y_0) \in d \iff \text{coordonatele lui } P \text{ verifică ecuația lui } d$$`,
        w: t`Așa îți verifici la final ecuația găsită: înlocuiești punctele date.` },
    ],
  },
];

// ---------------------------------------------------------------- MODELUL 4
const M4 = {
  n: 4,
  s1: [
    {
      id: 'm4-1-1', nr: 'I.1',
      q: t`Negați propoziția „Orice număr natural divizibil cu $6$ este divizibil cu $3$”.`,
      check: { t: 'mc', c: 0, o: [
        [t`Există un număr natural divizibil cu $6$ care nu este divizibil cu $3$.`],
        [t`Niciun număr natural divizibil cu $6$ nu este divizibil cu $3$.`, t`Asta e propoziția contrară, nu negația. Negația lui „orice” este „există … care nu”.`],
        [t`Orice număr natural divizibil cu $6$ nu este divizibil cu $3$.`, t`Ai negat finalul, dar ai păstrat „orice”. Se schimbă și cuantificatorul.`],
        [t`Există un număr natural care nu este divizibil cu $6$ și este divizibil cu $3$.`, t`Ai negat condiția „divizibil cu 6”. Ea rămâne la fel; se neagă doar ce se afirmă despre număr.`],
      ] },
      hint: t`Ce cuvânt arată că propoziția vorbește despre toate numerele? În ce se transformă el când negi?`,
      steps: [
        t`Propoziția are forma „orice număr (divizibil cu 6) are proprietatea P”, unde P = „este divizibil cu 3”. Adică $\forall x,\ p(x)$.`,
        t`Regula: $\rceil(\forall x,\ p(x)) \iff \exists x,\ \rceil p(x)$. „Orice” devine „există”, iar proprietatea P se neagă.`,
        t`Partea „divizibil cu 6” descrie despre ce numere vorbim, deci rămâne neschimbată.`,
      ],
      ans: t`„Există un număr natural divizibil cu $6$ care nu este divizibil cu $3$.”`,
      note: t`Verificare: propoziția inițială e adevărată ($6 = 2 \cdot 3$), deci negația ei e falsă. O negație are mereu valoarea de adevăr opusă.`,
      traps: [
        t`Negația nu este „Niciun număr …”. Aia e propoziția contrară și e mult mai tare decât negația.`,
        t`„Nu orice număr natural divizibil cu 6 este divizibil cu 3” e corectă logic, dar se așteaptă forma cu „există”. Scrie-o pe aceea.`,
      ],
      f: ['neg-oricare'],
    },
    {
      id: 'm4-1-2', nr: 'I.2',
      q: t`Fie propozițiile $p$: „$2^3 = 8$” și $q$: „$5 > 7$”. Stabiliți valoarea de adevăr a propoziției $(p \leftrightarrow q) \vee \rceil p$.`,
      check: { t: 'tf', a: false, why: t`Verifică $p \leftrightarrow q$: $p$ și $q$ au valori diferite, deci echivalența e falsă. Și $\rceil p$ e falsă.` },
      hint: t`Află întâi valoarea lui $p$ și a lui $q$ (1 sau 0). Apoi calculează paranteza, apoi $\rceil p$.`,
      steps: [
        t`$2^3 = 2 \cdot 2 \cdot 2 = 8$, deci $p$ este adevărată: $v(p) = 1$.`,
        t`$5 > 7$ e fals, deci $v(q) = 0$.`,
        t`$v(p \leftrightarrow q) = 1 \leftrightarrow 0 = 0$ (valori diferite, echivalența e falsă).`,
        t`$v(\rceil p) = 0$, pentru că $p$ e adevărată.`,
        t`$v\big((p \leftrightarrow q) \vee \rceil p\big) = 0 \vee 0 = 0$.`,
      ],
      ans: t`Propoziția este falsă.`,
      traps: [
        t`Echivalența e adevărată doar când $p$ și $q$ au aceeași valoare: $1 \leftrightarrow 0 = 0$.`,
        t`Disjuncția „sau” e falsă doar când ambele părți sunt false.`,
        t`Scrie valoarea fiecărei propoziții pe rând. Fiecare pas se punctează separat.`,
      ],
      f: ['tabel'],
    },
    {
      id: 'm4-1-3', nr: 'I.3',
      q: t`Determinați numerele reale $x$ pentru care $x - 1$; $x + 1$; $2x + 5$ sunt termeni consecutivi ai unei progresii geometrice.`,
      check: { t: 'set', a: [2, -3], l: 'x' },
      hint: t`Trei termeni consecutivi ai unei progresii geometrice: pătratul celui din mijloc este egal cu produsul celorlalți doi.`,
      steps: [
        t`Condiția: $b^2 = a \cdot c$, adică $(x + 1)^2 = (x - 1)(2x + 5)$.`,
        t`Stânga: $(x+1)^2 = x^2 + 2x + 1$. Dreapta: $(x-1)(2x+5) = 2x^2 + 5x - 2x - 5 = 2x^2 + 3x - 5$.`,
        t`$x^2 + 2x + 1 = 2x^2 + 3x - 5 \iff x^2 + x - 6 = 0$.`,
        t`$\Delta = 1 + 24 = 25$, deci $x_{1,2} = \dfrac{-1 \pm 5}{2}$: $x_1 = 2$, $x_2 = -3$.`,
        t`Verificare. Pentru $x = 2$: $1,\ 3,\ 9$ (rația $3$). Pentru $x = -3$: $-4,\ -2,\ -1$ (rația $\tfrac12$). Niciun termen nu e 0, deci ambele valori sunt bune.`,
      ],
      ans: t`$x \in \{-3,\ 2\}$`,
      traps: [
        t`Nu confunda cu progresia aritmetică, unde condiția este $2b = a + c$.`,
        t`La $(x-1)(2x+5)$ sunt patru produse: $2x^2 + 5x - 2x - 5$.`,
        t`Verifică la final că niciun termen nu este 0: într-o progresie geometrică termenii sunt nenuli.`,
      ],
      f: ['pg-mijloc', 'binom', 'grad2'],
    },
    {
      id: 'm4-1-4', nr: 'I.4',
      q: t`Un virus informatic infectează în prima zi $4$ calculatoare, iar în fiecare zi următoare numărul calculatoarelor nou infectate este de trei ori mai mare decât în ziua precedentă. Determinați câte calculatoare au fost infectate în total în primele $5$ zile.`,
      check: { t: 'fields', f: [{ l: t`\text{total}`, a: 484 }], traps: [
        { v: [324], m: t`324 sunt calculatoarele infectate doar în ziua a 5-a. Se cere totalul pe 5 zile.` },
        { v: [972], m: t`Ai calculat $4 \cdot 3^5$. Ziua a 5-a are $4 \cdot 3^4$, iar enunțul cere suma tuturor zilelor.` },
      ] },
      hint: t`Scrie câte calculatoare se infectează în fiecare zi. Ce fel de progresie formează numerele? Se cere un singur termen sau o sumă?`,
      steps: [
        t`Fiecare zi are de 3 ori mai multe infectări decât precedenta: progresie geometrică cu $b_1 = 4$ și $q = 3$.`,
        t`Pe zile: $4,\ 12,\ 36,\ 108,\ 324$.`,
        t`„În total” înseamnă suma: $S_5 = b_1 \cdot \dfrac{q^5 - 1}{q - 1} = 4 \cdot \dfrac{243 - 1}{2} = 4 \cdot 121 = 484$.`,
        t`Verificare: $4 + 12 + 36 + 108 + 324 = 484$.`,
      ],
      ans: t`$484$ de calculatoare`,
      traps: [
        t`Se cere totalul ($S_5$), nu numărul din ziua a 5-a ($b_5 = 324$).`,
        t`$b_5 = b_1 q^{4}$, nu $b_1 q^5$: exponentul este $n - 1$.`,
      ],
      f: ['pg-termen', 'pg-suma'],
    },
    {
      id: 'm4-1-5', nr: 'I.5',
      q: t`În reperul cartezian $xOy$, se consideră punctele $A(-3, 4)$ și $M(2, -1)$. Determinați coordonatele punctului $B$, știind că $M$ este mijlocul segmentului $AB$.`,
      check: { t: 'fields', f: [{ l: 'x_B', a: 7 }, { l: 'y_B', a: -6 }], traps: [
        { v: [-0.5, 1.5], m: t`Ai calculat mijlocul segmentului $AM$. Aici $M$ este mijlocul, iar $B$ e necunoscut.` },
      ] },
      hint: t`Scrie formula mijlocului cu $x_B$ și $y_B$ necunoscute, apoi rezolvă cele două ecuații.`,
      steps: [
        t`$x_M = \dfrac{x_A + x_B}{2} \Rightarrow 2 = \dfrac{-3 + x_B}{2} \Rightarrow -3 + x_B = 4 \Rightarrow x_B = 7$.`,
        t`$y_M = \dfrac{y_A + y_B}{2} \Rightarrow -1 = \dfrac{4 + y_B}{2} \Rightarrow 4 + y_B = -2 \Rightarrow y_B = -6$.`,
        t`Verificare: mijlocul lui $A(-3, 4)$ și $B(7, -6)$ este $\left(\tfrac{4}{2}, \tfrac{-2}{2}\right) = (2, -1) = M$.`,
      ],
      ans: t`$B(7, -6)$`,
      fig: { v: [-4, 8, -7, 5], pts: [['A', -3, 4, 'nw'], ['M', 2, -1, 'ne'], ['B', 7, -6, 'ne']], segs: [['A', 'B']] },
      traps: [
        t`Nu calcula mijlocul lui $A$ și $M$. Necunoscuta este $B$.`,
        t`Scurtătura: $x_B = 2x_M - x_A = 4 - (-3) = 7$. Atenție la minus urmat de număr negativ.`,
      ],
      f: ['mijloc', 'simetric'],
    },
    {
      id: 'm4-1-6', nr: 'I.6',
      q: t`În reperul cartezian $xOy$, determinați ecuația dreptei care trece prin punctul $A(1, -2)$ și este paralelă cu dreapta $d$: $y = 4x + 3$.`,
      check: { t: 'line', abc: [4, -1, -6], pts: [['A', 1, -2]], par: [4, -1, 3] },
      hint: t`Ce pantă are $d$? Dreptele paralele au aceeași pantă. Apoi folosește formula dreptei prin un punct, cu panta dată.`,
      steps: [
        t`În $y = 4x + 3$ panta este coeficientul lui $x$: $m_d = 4$.`,
        t`Dreapta căutată e paralelă cu $d$, deci are tot panta $m = 4$.`,
        t`Prin $A(1, -2)$: $y - (-2) = 4(x - 1) \Rightarrow y + 2 = 4x - 4 \Rightarrow y = 4x - 6$.`,
        t`Verificare: pentru $x = 1$ obții $y = 4 - 6 = -2$, deci $A$ e pe dreaptă. Și $-6 \neq 3$, deci nu e chiar dreapta $d$.`,
      ],
      ans: t`$y = 4x - 6$ (sau $4x - y - 6 = 0$)`,
      traps: [
        t`Panta e coeficientul lui $x$ ($4$), nu termenul liber ($3$).`,
        t`$y - (-2) = y + 2$. Greșeala de semn de aici e cea mai frecventă.`,
        t`Nu copia $n = 3$ de la $d$: atunci ai obține chiar dreapta $d$, care nu trece prin $A$.`,
      ],
      f: ['forme', 'paralel', 'dreapta-panta', 'pe-dreapta'],
    },
  ],
  s2: [
    {
      nr: 'II.1', intro: t`Se consideră progresia aritmetică $(a_n)_{n \geq 1}$, în care $a_2 + a_4 = 22$ și $a_6 = 26$.`,
      parts: [
        {
          id: 'm4-2-1a', nr: 'a)',
          q: t`Determinați rația $r$ și primul termen $a_1$ ai progresiei.`,
          check: { t: 'fields', f: [{ l: 'r', a: 5 }, { l: 'a_1', a: 1 }] },
          hint: t`Scrie $a_2$, $a_4$ și $a_6$ cu $a_1$ și $r$. Obții un sistem de două ecuații.`,
          steps: [
            t`$a_2 = a_1 + r$, $a_4 = a_1 + 3r$, $a_6 = a_1 + 5r$.`,
            t`$a_2 + a_4 = 22 \Rightarrow 2a_1 + 4r = 22 \Rightarrow a_1 + 2r = 11$.`,
            t`$a_6 = 26 \Rightarrow a_1 + 5r = 26$.`,
            t`Scazi prima ecuație din a doua: $3r = 15 \Rightarrow r = 5$. Apoi $a_1 = 11 - 2 \cdot 5 = 1$.`,
            t`Verificare: $a_2 = 6$, $a_4 = 16$, suma $22$; $a_6 = 1 + 25 = 26$.`,
          ],
          ans: t`$r = 5$, $a_1 = 1$`,
          note: t`Scurtătură: $a_3$ e termenul din mijloc între $a_2$ și $a_4$, deci $a_2 + a_4 = 2a_3$, adică $a_3 = 11$. Apoi $a_6 - a_3 = 3r = 15$.`,
          traps: [
            t`$a_4 = a_1 + 3r$, nu $a_1 + 4r$: coeficientul lui $r$ este indicele minus 1.`,
          ],
          f: ['pa-termen', 'pa-mijloc', 'pa-dif'],
        },
        {
          id: 'm4-2-1b', nr: 'b)',
          q: t`Calculați suma primilor $12$ termeni ai progresiei aritmetice.`,
          check: { t: 'fields', f: [{ l: 'S_{12}', a: 342 }], traps: [
            { v: [372], m: t`În formulă apare $(n-1)r = 11r$, nu $12r$.` },
            { v: [56], m: t`$56$ este $a_{12}$. Se cere suma primilor 12 termeni.` },
          ] },
          hint: t`Ai $a_1 = 1$ și $r = 5$. Folosește formula sumei cu $a_1$ și $r$, pentru $n = 12$.`,
          steps: [
            t`$S_{12} = \dfrac{\left[2a_1 + 11r\right] \cdot 12}{2} = (2 + 55) \cdot 6 = 57 \cdot 6 = 342$.`,
            t`Altfel: $a_{12} = 1 + 11 \cdot 5 = 56$, iar $S_{12} = \dfrac{(1 + 56) \cdot 12}{2} = 342$.`,
          ],
          ans: t`$S_{12} = 342$`,
          traps: [t`Coeficientul lui $r$ este $n - 1 = 11$.`],
          f: ['pa-suma', 'pa-termen'],
        },
        {
          id: 'm4-2-1c', nr: 'c)',
          q: t`Determinați cel mai mare număr natural $n$ pentru care $a_1 + a_2 + \ldots + a_n < 1000$.`,
          check: { t: 'fields', f: [{ l: 'n', a: 20 }], traps: [
            { v: [21], m: t`$S_{21} = \dfrac{21 \cdot 102}{2} = 1071$, care trece de 1000.` },
          ] },
          hint: t`Scrie $S_n$ în funcție de $n$. Estimează $n$, apoi verifică două valori vecine.`,
          steps: [
            t`$S_n = \dfrac{\left[2 \cdot 1 + (n-1) \cdot 5\right] n}{2} = \dfrac{n(5n - 3)}{2}$.`,
            t`Condiția: $\dfrac{n(5n-3)}{2} < 1000 \iff n(5n - 3) < 2000$.`,
            t`Estimare: $5n^2 \approx 2000$, deci $n^2 \approx 400$ și $n \approx 20$.`,
            t`$n = 20$: $20 \cdot 97 = 1940 < 2000$, deci $S_{20} = 970 < 1000$. Merge.`,
            t`$n = 21$: $21 \cdot 102 = 2142 > 2000$, deci $S_{21} = 1071 > 1000$. Nu merge.`,
            t`Toți termenii sunt pozitivi, deci suma crește cu $n$: pentru orice $n \geq 21$ suma trece de 1000.`,
          ],
          ans: t`$n = 20$`,
          traps: [
            t`Verifică mereu și $n + 1$. Din asta se vede că $n$ e cel mai mare.`,
            t`Inegalitatea e strictă ($<$). Dacă $S_n$ ar fi fost exact $1000$, acel $n$ nu ar fi fost bun.`,
            t`Spune de ce sumele cresc (termeni pozitivi). Altfel nu ai arătat că $n = 20$ e cel mai mare.`,
          ],
          f: ['pa-suma'],
        },
      ],
    },
    {
      nr: 'II.2', intro: t`Se consideră progresia geometrică $(b_n)_{n \geq 1}$, în care $b_2 = 27$ și $b_5 = 1$.`,
      parts: [
        {
          id: 'm4-2-2a', nr: 'a)',
          q: t`Determinați rația $q$ și primul termen $b_1$ ai progresiei geometrice.`,
          check: { t: 'fields', f: [{ l: 'q', a: 1 / 3 }, { l: 'b_1', a: 81 }], traps: [
            { v: [3, 9], m: t`Ai împărțit invers: $\dfrac{b_5}{b_2} = q^3$, deci $q^3 = \dfrac{1}{27}$.` },
            { v: [1 / 3, 9], m: t`$b_1 = b_2 : q = 27 : \tfrac13 = 27 \cdot 3 = 81$.` },
          ] },
          hint: t`Împarte $b_5$ la $b_2$. Ce putere a lui $q$ obții?`,
          steps: [
            t`$\dfrac{b_5}{b_2} = q^{5-2} = q^3$, deci $q^3 = \dfrac{1}{27}$.`,
            t`$\dfrac{1}{27} = \left(\dfrac{1}{3}\right)^3$, deci $q = \dfrac{1}{3}$ (o putere a treia are o singură rădăcină reală).`,
            t`$b_2 = b_1 \cdot q \Rightarrow b_1 = \dfrac{b_2}{q} = 27 : \dfrac{1}{3} = 81$.`,
            t`Verificare: $81,\ 27,\ 9,\ 3,\ 1$, deci $b_2 = 27$ și $b_5 = 1$.`,
          ],
          ans: t`$q = \dfrac{1}{3}$, $b_1 = 81$`,
          traps: [
            t`$q^3 = \tfrac{1}{27}$ are o singură soluție, $q = \tfrac13$. Varianta $\pm$ apare doar la puteri pare ($q^2$).`,
            t`A împărți la $\tfrac13$ înseamnă a înmulți cu $3$.`,
          ],
          f: ['pg-raport', 'pg-termen', 'puteri'],
        },
        {
          id: 'm4-2-2b', nr: 'b)',
          q: t`Calculați suma primilor patru termeni ai progresiei geometrice.`,
          check: { t: 'fields', f: [{ l: 'S_4', a: 120 }], traps: [
            { v: [121], m: t`Ai adunat cinci termeni (și pe $b_5 = 1$). Se cer primii patru.` },
          ] },
          hint: t`Primii patru termeni sunt mici: îi poți scrie și aduna direct.`,
          steps: [
            t`Termenii: $81,\ 27,\ 9,\ 3$.`,
            t`$S_4 = 81 + 27 + 9 + 3 = 120$.`,
            t`Cu formula: $S_4 = 81 \cdot \dfrac{1 - \left(\frac13\right)^4}{1 - \frac13} = 81 \cdot \dfrac{\frac{80}{81}}{\frac23} = 80 \cdot \dfrac{3}{2} = 120$.`,
          ],
          ans: t`$S_4 = 120$`,
          traps: [t`Când $q < 1$, folosește forma $\dfrac{1 - q^n}{1 - q}$: eviți calculul cu numere negative.`],
          f: ['pg-suma'],
        },
        {
          id: 'm4-2-2c', nr: 'c)',
          q: t`Determinați numărul natural $n$ pentru care $b_n = \dfrac{1}{27}$.`,
          check: { t: 'fields', f: [{ l: 'n', a: 8 }], traps: [
            { v: [9], m: t`Verifică exponentul: $b_n = b_1 q^{n-1}$, cu $n - 1$, nu $n$.` },
            { v: [7], m: t`Continuă șirul: $b_5 = 1$, $b_6 = \tfrac13$, $b_7 = \tfrac19$, $b_8 = ?$` },
          ] },
          hint: t`Scrie $b_n$ ca o putere a lui $3$, iar $\dfrac{1}{27}$ tot ca putere a lui $3$.`,
          steps: [
            t`$b_n = 81 \cdot \left(\dfrac{1}{3}\right)^{n-1} = 3^4 \cdot 3^{-(n-1)} = 3^{5-n}$.`,
            t`$\dfrac{1}{27} = 3^{-3}$.`,
            t`$3^{5-n} = 3^{-3} \Rightarrow 5 - n = -3 \Rightarrow n = 8$.`,
            t`Verificare: $b_5 = 1$, $b_6 = \tfrac13$, $b_7 = \tfrac19$, $b_8 = \tfrac{1}{27}$.`,
          ],
          ans: t`$n = 8$`,
          traps: [t`$\left(\tfrac13\right)^{n-1} = 3^{-(n-1)}$: minusul se aplică întregului exponent.`],
          f: ['pg-termen', 'puteri'],
        },
      ],
    },
    {
      nr: 'II.3', intro: t`În reperul cartezian $xOy$, se consideră punctele $A(1, 3)$, $B(5, 1)$ și $C(a, 6)$.`,
      parts: [
        {
          id: 'm4-2-3a', nr: 'a)',
          q: t`Determinați ecuația dreptei $AB$.`,
          check: { t: 'line', abc: [1, 2, -7], pts: [['A', 1, 3], ['B', 5, 1]] },
          hint: t`Calculează panta $m_{AB}$, apoi scrie dreapta prin $A$ cu această pantă.`,
          steps: [
            t`$m_{AB} = \dfrac{y_B - y_A}{x_B - x_A} = \dfrac{1 - 3}{5 - 1} = \dfrac{-2}{4} = -\dfrac{1}{2}$.`,
            t`Prin $A(1, 3)$: $y - 3 = -\dfrac{1}{2}(x - 1)$. Înmulțești cu 2: $2y - 6 = -x + 1$.`,
            t`Deci $x + 2y - 7 = 0$, sau $y = -\dfrac{1}{2}x + \dfrac{7}{2}$.`,
            t`Verificare cu $B(5, 1)$: $5 + 2 - 7 = 0$.`,
          ],
          ans: t`$AB$: $x + 2y - 7 = 0$`,
          note: t`La fel de bine merge formula dreptei prin două puncte: $\dfrac{y - 3}{1 - 3} = \dfrac{x - 1}{5 - 1}$.`,
          traps: [t`Verifică ecuația cu ambele puncte. Dacă unul nu o verifică, ai greșit un semn.`],
          f: ['panta', 'dreapta-panta', 'dreapta-2p', 'pe-dreapta'],
        },
        {
          id: 'm4-2-3b', nr: 'b)',
          q: t`Determinați numărul real $a$ pentru care $CA = CB$.`,
          check: { t: 'fields', f: [{ l: 'a', a: 5 }] },
          hint: t`Scrie $CA^2$ și $CB^2$ cu formula distanței și egalează-le.`,
          steps: [
            t`$CA^2 = (1 - a)^2 + (3 - 6)^2 = (a - 1)^2 + 9$.`,
            t`$CB^2 = (5 - a)^2 + (1 - 6)^2 = (a - 5)^2 + 25$.`,
            t`$a^2 - 2a + 1 + 9 = a^2 - 10a + 25 + 25 \iff -2a + 10 = -10a + 50 \iff 8a = 40 \iff a = 5$.`,
            t`Verificare: $C(5, 6)$, $CA^2 = 16 + 9 = 25$, $CB^2 = 0 + 25 = 25$.`,
          ],
          ans: t`$a = 5$`,
          fig: { v: [-1, 7, -1, 7], pts: [['A', 1, 3, 'nw'], ['B', 5, 1, 'se'], ['C', 5, 6, 'ne']], segs: [['A', 'B', 'soft'], ['C', 'A', 'acc'], ['C', 'B', 'acc']] },
          traps: [
            t`Lucrează cu pătratele distanțelor, fără radicali.`,
            t`Termenii cu $a^2$ se reduc. Dacă îți rămâne $a^2$, ai greșit un semn.`,
            t`$(1 - a)^2 = (a - 1)^2$: ordinea din paranteză nu contează la pătrat.`,
          ],
          f: ['distanta', 'egal-dist', 'binom'],
        },
        {
          id: 'm4-2-3c', nr: 'c)',
          q: t`Determinați numărul real $a$ pentru care dreapta $CM$, unde $M$ este mijlocul segmentului $AB$, este paralelă cu dreapta $d$: $y = 4x$.`,
          check: { t: 'fields', f: [{ l: 'a', a: 4 }] },
          hint: t`Află $M$. Scrie panta lui $CM$ cu $a$ și pune condiția să fie egală cu panta lui $d$.`,
          steps: [
            t`$M\left(\dfrac{1+5}{2}, \dfrac{3+1}{2}\right) = M(3, 2)$.`,
            t`$m_{CM} = \dfrac{6 - 2}{a - 3} = \dfrac{4}{a - 3}$, cu $a \neq 3$.`,
            t`$m_d = 4$. Paralele: $\dfrac{4}{a - 3} = 4 \iff a - 3 = 1 \iff a = 4$.`,
            t`$M$ nu e pe $d$ ($4 \cdot 3 = 12 \neq 2$), deci $CM$ și $d$ sunt drepte diferite, paralele.`,
          ],
          ans: t`$a = 4$`,
          fig: { v: [-1, 7, -1, 7], pts: [['A', 1, 3, 'nw'], ['B', 5, 1, 'se'], ['M', 3, 2, 'se'], ['C', 4, 6, 'e']], segs: [['A', 'B', 'soft']], lines: [[4, -1, 0, 'd'], [4, -1, -10, 'CM', 0.12]] },
          traps: [
            t`Panta: aceeași ordine sus și jos, $\dfrac{y_C - y_M}{x_C - x_M}$.`,
            t`Scrie condiția $a \neq 3$, ca numitorul să nu fie 0.`,
          ],
          f: ['mijloc', 'panta', 'paralel'],
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------- MODELUL 6
const M6 = {
  n: 6,
  s1: [
    {
      id: 'm6-1-1', nr: 'I.1',
      q: t`Negați propoziția „Există un număr real $x$ astfel încât $x^2 = -4$”.`,
      check: { t: 'mc', c: 2, o: [
        [t`Există un număr real $x$ astfel încât $x^2 \neq -4$.`, t`Ai negat doar egalitatea. „Există” trebuie să devină „oricare”.`],
        [t`Oricare ar fi numărul real $x$, $x^2 = -4$.`, t`Ai schimbat cuantificatorul, dar ai uitat să negi egalitatea.`],
        [t`Oricare ar fi numărul real $x$, $x^2 \neq -4$.`],
        [t`Există un număr real $x$ astfel încât $x^2 = 4$.`, t`Negația nu schimbă numerele din propoziție.`],
      ] },
      hint: t`Negația lui „există” este „oricare ar fi”. Ce se întâmplă cu egalitatea?`,
      steps: [
        t`Propoziția are forma $\exists x \in \mathbb{R},\ x^2 = -4$.`,
        t`Regula: $\rceil(\exists x,\ p(x)) \iff \forall x,\ \rceil p(x)$.`,
        t`„Există” devine „oricare ar fi”, iar „$=$” devine „$\neq$”.`,
      ],
      ans: t`„Oricare ar fi numărul real $x$, $x^2 \neq -4$.”`,
      note: t`Verificare: pătratul unui număr real e mereu $\geq 0$, deci nu poate fi $-4$. Propoziția inițială e falsă, iar negația ei e adevărată.`,
      traps: [
        t`Se schimbă două lucruri: cuantificatorul ($\exists \to \forall$) și proprietatea ($= \to \neq$).`,
        t`„Nu există un număr real $x$ astfel încât $x^2 = -4$” e corectă logic. Forma cu „oricare” e cea mai sigură.`,
      ],
      f: ['neg-exista'],
    },
    {
      id: 'm6-1-2', nr: 'I.2',
      q: t`Fie propozițiile $p$: „$100$ este pătrat perfect” și $q$: „$3 + 4 = 8$”. Stabiliți valoarea de adevăr a propoziției $p \wedge (q \to \rceil p)$.`,
      check: { t: 'tf', a: true, why: t`Uită-te la $q \to \rceil p$: e $0 \to 0$, iar o implicație cu ipoteza falsă e adevărată.` },
      hint: t`Calculează pe rând $v(p)$, $v(q)$, $v(\rceil p)$, apoi implicația din paranteză.`,
      steps: [
        t`$100 = 10^2$, deci $v(p) = 1$.`,
        t`$3 + 4 = 7 \neq 8$, deci $v(q) = 0$.`,
        t`$v(\rceil p) = 0$.`,
        t`$v(q \to \rceil p) = 0 \to 0 = 1$ (implicația e falsă doar când $1 \to 0$).`,
        t`$v\big(p \wedge (q \to \rceil p)\big) = 1 \wedge 1 = 1$.`,
      ],
      ans: t`Propoziția este adevărată.`,
      traps: [
        t`O implicație cu ipoteza falsă este adevărată: $0 \to 0 = 1$ și $0 \to 1 = 1$.`,
        t`„Și” ($\wedge$) e adevărată doar când ambele părți sunt adevărate.`,
      ],
      f: ['tabel'],
    },
    {
      id: 'm6-1-3', nr: 'I.3',
      q: t`Determinați numerele reale $x$ pentru care $x$; $x + 4$; $9x$ sunt termeni consecutivi ai unei progresii geometrice.`,
      check: { t: 'set', a: [2, -1], l: 'x' },
      hint: t`Pătratul termenului din mijloc este egal cu produsul celorlalți doi. Ecuația obținută are două soluții.`,
      steps: [
        t`Condiția: $(x + 4)^2 = x \cdot 9x = 9x^2 = (3x)^2$.`,
        t`Două pătrate egale: $x + 4 = 3x$ sau $x + 4 = -3x$.`,
        t`$x + 4 = 3x \Rightarrow x = 2$. $\ x + 4 = -3x \Rightarrow 4x = -4 \Rightarrow x = -1$.`,
        t`Altfel, prin desfacere: $x^2 + 8x + 16 = 9x^2 \iff x^2 - x - 2 = 0$, cu $\Delta = 9$ și $x \in \{2, -1\}$.`,
        t`Verificare: $x = 2$ dă $2,\ 6,\ 18$ (rația 3); $x = -1$ dă $-1,\ 3,\ -9$ (rația $-3$).`,
      ],
      ans: t`$x \in \{-1,\ 2\}$`,
      traps: [
        t`Dacă scrii direct $x + 4 = 3x$, pierzi soluția $x = -1$. Corect: $x + 4 = \pm 3x$.`,
        t`Rația poate fi negativă: $-1,\ 3,\ -9$ e o progresie geometrică.`,
      ],
      f: ['pg-mijloc', 'patrat', 'grad2'],
    },
    {
      id: 'm6-1-4', nr: 'I.4',
      q: t`O sumă de $5000$ de lei este depusă la bancă, cu o dobândă de $10\%$ pe an. La sfârșitul fiecărui an, dobânda se adaugă la suma din cont. Calculați suma din cont după $3$ ani.`,
      check: { t: 'fields', f: [{ l: t`\text{suma (lei)}`, a: 6655 }], traps: [
        { v: [6500], m: t`Asta e dobânda simplă (500 lei pe an). Dobânda se adaugă la sumă, deci în anul al doilea se calculează 10% din 5500.` },
        { v: [1655], m: t`1655 lei este doar dobânda câștigată. Se cere suma din cont.` },
        { v: [6050], m: t`6050 lei este suma după 2 ani. Mai e un an.` },
      ] },
      hint: t`După un an suma devine $5000 \cdot 1{,}1$. Ce se întâmplă în anul al doilea?`,
      steps: [
        t`A adăuga 10% înseamnă a înmulți cu $1 + \dfrac{10}{100} = 1{,}1$.`,
        t`După 1 an: $5000 \cdot 1{,}1 = 5500$ lei.`,
        t`După 2 ani: $5500 \cdot 1{,}1 = 6050$ lei.`,
        t`După 3 ani: $6050 \cdot 1{,}1 = 6655$ lei.`,
        t`Într-un singur calcul: $5000 \cdot 1{,}1^3 = 5000 \cdot 1{,}331 = 6655$ lei.`,
      ],
      ans: t`$6655$ lei`,
      traps: [
        t`Dobânda se calculează în fiecare an la suma nouă, nu la 5000. De aceea nu e $5000 + 3 \cdot 500$.`,
        t`Se cere suma din cont, nu doar dobânda.`,
      ],
      f: ['dobanda', 'pg-termen'],
    },
    {
      id: 'm6-1-5', nr: 'I.5',
      q: t`În reperul cartezian $xOy$, se consideră punctele $A(-4, 1)$ și $B(2, 9)$. Determinați coordonatele mijlocului segmentului $AB$.`,
      check: { t: 'fields', f: [{ l: 'x_M', a: -1 }, { l: 'y_M', a: 5 }], traps: [
        { v: [3, 4], m: t`Ai scăzut coordonatele. La mijloc ele se adună: $\dfrac{-4 + 2}{2}$.` },
      ] },
      hint: t`Aduni abscisele și împarți la 2; la fel cu ordonatele.`,
      steps: [
        t`$x_M = \dfrac{-4 + 2}{2} = \dfrac{-2}{2} = -1$.`,
        t`$y_M = \dfrac{1 + 9}{2} = 5$.`,
      ],
      ans: t`$M(-1, 5)$`,
      traps: [t`$-4 + 2 = -2$, nu $-6$ și nu $6$.`],
      f: ['mijloc'],
    },
    {
      id: 'm6-1-6', nr: 'I.6',
      q: t`În reperul cartezian $xOy$, se consideră punctele $A(2, 3)$ și $B(4, -1)$. Determinați ecuația dreptei $AB$.`,
      check: { t: 'line', abc: [2, 1, -7], pts: [['A', 2, 3], ['B', 4, -1]] },
      hint: t`Panta $m_{AB}$, apoi dreapta prin $A$ cu panta $m_{AB}$.`,
      steps: [
        t`$m_{AB} = \dfrac{-1 - 3}{4 - 2} = \dfrac{-4}{2} = -2$.`,
        t`$y - 3 = -2(x - 2) \Rightarrow y - 3 = -2x + 4 \Rightarrow y = -2x + 7$.`,
        t`Verificare cu $B(4, -1)$: $-2 \cdot 4 + 7 = -1$.`,
      ],
      ans: t`$y = -2x + 7$ (sau $2x + y - 7 = 0$)`,
      traps: [t`$-2 \cdot (-2) = +4$: atenție la semnul de la desfacerea parantezei.`],
      f: ['panta', 'dreapta-panta', 'dreapta-2p', 'pe-dreapta'],
    },
  ],
  s2: [
    {
      nr: 'II.1', intro: t`Se consideră progresia aritmetică $(a_n)_{n \geq 1}$, în care $a_4 = 17$ și $a_{10} = 47$.`,
      parts: [
        {
          id: 'm6-2-1a', nr: 'a)',
          q: t`Determinați rația $r$ și primul termen $a_1$ ai progresiei.`,
          check: { t: 'fields', f: [{ l: 'r', a: 5 }, { l: 'a_1', a: 2 }] },
          hint: t`Cu cât crește progresia de la $a_4$ la $a_{10}$? De câte ori se adaugă $r$?`,
          steps: [
            t`$a_{10} - a_4 = (10 - 4)\,r = 6r$, deci $6r = 47 - 17 = 30$ și $r = 5$.`,
            t`$a_4 = a_1 + 3r \Rightarrow 17 = a_1 + 15 \Rightarrow a_1 = 2$.`,
            t`Verificare: $a_{10} = 2 + 9 \cdot 5 = 47$.`,
          ],
          ans: t`$r = 5$, $a_1 = 2$`,
          traps: [t`De la $a_4$ la $a_{10}$ sunt $6$ pași, nu $7$.`],
          f: ['pa-dif', 'pa-termen'],
        },
        {
          id: 'm6-2-1b', nr: 'b)',
          q: t`Calculați suma primilor $16$ termeni ai progresiei aritmetice.`,
          check: { t: 'fields', f: [{ l: 'S_{16}', a: 632 }], traps: [
            { v: [672], m: t`În formulă apare $(n-1)r = 15r$, nu $16r$.` },
            { v: [77], m: t`$77$ este $a_{16}$. Se cere suma.` },
          ] },
          hint: t`$a_1 = 2$, $r = 5$, $n = 16$ în formula sumei.`,
          steps: [
            t`$S_{16} = \dfrac{\left[2 \cdot 2 + 15 \cdot 5\right] \cdot 16}{2} = 79 \cdot 8 = 632$.`,
            t`Altfel: $a_{16} = 2 + 75 = 77$, iar $S_{16} = \dfrac{(2 + 77) \cdot 16}{2} = 632$.`,
          ],
          ans: t`$S_{16} = 632$`,
          traps: [t`$2a_1 = 4$, nu $2$.`],
          f: ['pa-suma'],
        },
        {
          id: 'm6-2-1c', nr: 'c)',
          q: t`Arătați că $a_1 + a_2 + \ldots + a_n = \dfrac{n(5n - 1)}{2}$, pentru orice număr natural nenul $n$.`,
          check: { t: 'self' },
          hint: t`Pornește de la formula sumei cu $a_1$ și $r$ și înlocuiește $a_1 = 2$, $r = 5$. Simplifică paranteza.`,
          steps: [
            t`$a_1 + a_2 + \ldots + a_n = S_n = \dfrac{\left[2a_1 + (n-1)\,r\right] n}{2}$.`,
            t`Înlocuiești: $S_n = \dfrac{\left[4 + 5(n - 1)\right] n}{2} = \dfrac{(4 + 5n - 5)\,n}{2}$.`,
            t`$S_n = \dfrac{(5n - 1)\,n}{2} = \dfrac{n(5n - 1)}{2}$, pentru orice $n \in \mathbb{N}^*$.`,
          ],
          ans: t`Calculul general dă exact $\dfrac{n(5n-1)}{2}$.`,
          note: t`Control rapid (nu înlocuiește demonstrația): pentru $n = 1$ obții $\tfrac{1 \cdot 4}{2} = 2 = a_1$, iar pentru $n = 2$ obții $\tfrac{2 \cdot 9}{2} = 9 = 2 + 7$.`,
          traps: [
            t`La „arătați că” nu ajunge să verifici pentru $n = 1, 2, 3$. Trebuie calculul pentru $n$ oarecare.`,
            t`Scrie formula de la care pleci, înlocuirea și simplificarea. Fiecare se punctează.`,
          ],
          f: ['pa-suma'],
        },
      ],
    },
    {
      nr: 'II.2', intro: t`Se consideră progresia geometrică $(b_n)_{n \geq 1}$ cu rația pozitivă, în care $b_1 = 3$ și $b_2 + b_3 = 36$.`,
      parts: [
        {
          id: 'm6-2-2a', nr: 'a)',
          q: t`Determinați rația $q$ a progresiei geometrice.`,
          check: { t: 'fields', f: [{ l: 'q', a: 3 }], traps: [
            { v: [-4], m: t`$q = -4$ verifică ecuația, dar enunțul spune că rația e pozitivă.` },
          ] },
          hint: t`$b_2 = 3q$, $b_3 = 3q^2$. Obții o ecuație de gradul al II-lea în $q$.`,
          steps: [
            t`$b_2 = b_1 q = 3q$, $b_3 = b_1 q^2 = 3q^2$.`,
            t`$3q + 3q^2 = 36 \iff q^2 + q - 12 = 0$.`,
            t`$\Delta = 1 + 48 = 49$, deci $q = \dfrac{-1 \pm 7}{2}$: $q = 3$ sau $q = -4$.`,
            t`Rația e pozitivă, deci $q = 3$. Verificare: $9 + 27 = 36$.`,
          ],
          ans: t`$q = 3$`,
          traps: [t`Citește condițiile din enunț („rația pozitivă”) și elimină soluția care nu le respectă. Scrie de ce o elimini.`],
          f: ['pg-termen', 'grad2'],
        },
        {
          id: 'm6-2-2b', nr: 'b)',
          q: t`Calculați suma primilor cinci termeni ai progresiei geometrice.`,
          check: { t: 'fields', f: [{ l: 'S_5', a: 363 }], traps: [
            { v: [1092], m: t`Ai adunat șase termeni. Se cer primii cinci.` },
          ] },
          hint: t`$b_1 = 3$, $q = 3$, $n = 5$.`,
          steps: [
            t`$S_5 = b_1 \cdot \dfrac{q^5 - 1}{q - 1} = 3 \cdot \dfrac{243 - 1}{2} = 3 \cdot 121 = 363$.`,
            t`Verificare: $3 + 9 + 27 + 81 + 243 = 363$.`,
          ],
          ans: t`$S_5 = 363$`,
          traps: [t`$3^5 = 243$, nu $15$ și nu $125$.`],
          f: ['pg-suma'],
        },
        {
          id: 'm6-2-2c', nr: 'c)',
          q: t`Determinați numărul natural $n$ pentru care $b_n = 729$.`,
          check: { t: 'fields', f: [{ l: 'n', a: 6 }], traps: [
            { v: [7], m: t`Ai uitat factorul $b_1 = 3$: $b_n = 3 \cdot 3^{n-1} = 3^n$.` },
          ] },
          hint: t`$b_n = 3 \cdot 3^{n-1}$. Scrie și $729$ ca putere a lui $3$.`,
          steps: [
            t`$b_n = 3 \cdot 3^{n-1} = 3^{n}$.`,
            t`$729 = 3^6$.`,
            t`$3^n = 3^6 \Rightarrow n = 6$.`,
          ],
          ans: t`$n = 6$`,
          traps: [t`$3 \cdot 3^{n-1} = 3^{1 + n - 1} = 3^n$.`],
          f: ['pg-termen', 'puteri'],
        },
      ],
    },
    {
      nr: 'II.3', intro: t`În reperul cartezian $xOy$, se consideră punctele $A(2, -1)$, $B(6, 1)$ și $C(a, 3)$.`,
      parts: [
        {
          id: 'm6-2-3a', nr: 'a)',
          q: t`Determinați coordonatele mijlocului $M$ al segmentului $AB$.`,
          check: { t: 'fields', f: [{ l: 'x_M', a: 4 }, { l: 'y_M', a: 0 }] },
          hint: t`Media coordonatelor.`,
          steps: [t`$M\left(\dfrac{2 + 6}{2}, \dfrac{-1 + 1}{2}\right) = M(4, 0)$.`],
          ans: t`$M(4, 0)$`,
          traps: [t`$-1 + 1 = 0$, deci $M$ este pe axa $Ox$.`],
          f: ['mijloc'],
        },
        {
          id: 'm6-2-3b', nr: 'b)',
          q: t`Determinați numărul real $a$ pentru care punctele $A$, $B$ și $C$ sunt coliniare.`,
          check: { t: 'fields', f: [{ l: 'a', a: 10 }] },
          hint: t`Coliniare înseamnă că panta $AB$ e egală cu panta $AC$.`,
          steps: [
            t`$m_{AB} = \dfrac{1 - (-1)}{6 - 2} = \dfrac{2}{4} = \dfrac{1}{2}$.`,
            t`$m_{AC} = \dfrac{3 - (-1)}{a - 2} = \dfrac{4}{a - 2}$, cu $a \neq 2$.`,
            t`$\dfrac{4}{a - 2} = \dfrac{1}{2} \iff a - 2 = 8 \iff a = 10$.`,
            t`Verificare: $m_{BC} = \dfrac{3 - 1}{10 - 6} = \dfrac{1}{2}$.`,
          ],
          ans: t`$a = 10$`,
          fig: { v: [-1, 11, -2, 4], pts: [['A', 2, -1, 'se'], ['B', 6, 1, 'se'], ['C', 10, 3, 'nw']], lines: [[1, -2, -4, '']] },
          traps: [
            t`$3 - (-1) = 4$, nu $2$.`,
            t`Pentru $a = 2$, $AC$ ar fi verticală, iar $AB$ nu e. De aceea $a \neq 2$.`,
          ],
          f: ['panta', 'coliniare'],
        },
        {
          id: 'm6-2-3c', nr: 'c)',
          q: t`Determinați numărul real $a$ pentru care dreapta $CM$ este paralelă cu dreapta $d$: $y = -3x + 1$.`,
          check: { t: 'fields', f: [{ l: 'a', a: 3 }], traps: [
            { v: [5], m: t`Atenție la semn: $\dfrac{3}{a - 4} = -3 \Rightarrow a - 4 = -1$.` },
          ] },
          hint: t`$M(4, 0)$ de la a). Panta lui $CM$ trebuie să fie $-3$.`,
          steps: [
            t`$m_{CM} = \dfrac{3 - 0}{a - 4} = \dfrac{3}{a - 4}$, cu $a \neq 4$.`,
            t`$m_d = -3$. $\ \dfrac{3}{a - 4} = -3 \iff a - 4 = -1 \iff a = 3$.`,
            t`$M$ nu e pe $d$ ($-3 \cdot 4 + 1 = -11 \neq 0$), deci dreptele sunt diferite.`,
          ],
          ans: t`$a = 3$`,
          fig: { v: [-1, 7, -3, 5], pts: [['M', 4, 0, 'e'], ['C', 3, 3, 'e']], lines: [[3, 1, -1, 'd'], [3, 1, -12, 'CM']] },
          traps: [t`Panta lui $d$ e $-3$, cu minus.`],
          f: ['panta', 'paralel', 'forme'],
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------- MODELUL 7
const M7 = {
  n: 7,
  s1: [
    {
      id: 'm7-1-1', nr: 'I.1',
      q: t`Negați propoziția „Orice număr prim este impar”.`,
      check: { t: 'mc', c: 1, o: [
        [t`Niciun număr prim nu este impar.`, t`Asta e propoziția contrară. Negația lui „orice” este „există … care nu”.`],
        [t`Există un număr prim care nu este impar.`],
        [t`Orice număr prim este par.`, t`Ai negat proprietatea, dar ai păstrat „orice”.`],
        [t`Există un număr impar care nu este prim.`, t`Ai inversat rolurile: vorbim despre numerele prime, iar proprietatea negată este „impar”.`],
      ] },
      hint: t`„Orice” devine „există”. Ce proprietate se neagă?`,
      steps: [
        t`Forma: „orice număr prim este impar”, adică $\forall x,\ p(x)$.`,
        t`Negația: $\exists x,\ \rceil p(x)$, adică „există un număr prim care nu este impar”.`,
      ],
      ans: t`„Există un număr prim care nu este impar.” (sau „… care este par”)`,
      note: t`Verificare: $2$ este prim și par, deci negația e adevărată, iar propoziția inițială e falsă.`,
      traps: [t`Rămâne „număr prim”; se neagă doar „este impar”.`],
      f: ['neg-oricare'],
    },
    {
      id: 'm7-1-2', nr: 'I.2',
      q: t`Fie propozițiile $p$: „$-3 \in \mathbb{N}$” și $q$: „$\dfrac{1}{2} \in \mathbb{Q}$”. Stabiliți valoarea de adevăr a propoziției $(\rceil p \wedge q) \to p$.`,
      check: { t: 'tf', a: false, why: t`Paranteza $\rceil p \wedge q$ e $1 \wedge 1 = 1$, iar $p$ e falsă: $1 \to 0 = 0$.` },
      hint: t`$\mathbb{N} = \{0, 1, 2, \ldots\}$. Apoi paranteza, apoi implicația.`,
      steps: [
        t`$\mathbb{N}$ nu conține numere negative, deci $v(p) = 0$.`,
        t`$\dfrac12$ este o fracție, deci $v(q) = 1$.`,
        t`$v(\rceil p) = 1$, deci $v(\rceil p \wedge q) = 1 \wedge 1 = 1$.`,
        t`$v\big((\rceil p \wedge q) \to p\big) = 1 \to 0 = 0$.`,
      ],
      ans: t`Propoziția este falsă.`,
      traps: [
        t`Implicația $1 \to 0$ este singurul caz fals.`,
        t`$\mathbb{N}$ (naturale) nu are numere negative; $\mathbb{Z}$ (întregi) are.`,
      ],
      f: ['tabel'],
    },
    {
      id: 'm7-1-3', nr: 'I.3',
      q: t`Determinați numerele reale $x$ pentru care $x^2$; $x + 4$; $4x + 5$ sunt termeni consecutivi ai unei progresii aritmetice.`,
      check: { t: 'set', a: [1, -3], l: 'x' },
      hint: t`Într-o progresie aritmetică, dublul termenului din mijloc este suma celorlalți doi.`,
      steps: [
        t`Condiția: $2b = a + c$, adică $2(x + 4) = x^2 + 4x + 5$.`,
        t`$2x + 8 = x^2 + 4x + 5 \iff x^2 + 2x - 3 = 0$.`,
        t`$\Delta = 4 + 12 = 16$, deci $x = \dfrac{-2 \pm 4}{2}$: $x = 1$ sau $x = -3$.`,
        t`Verificare: $x = 1$ dă $1,\ 5,\ 9$ (rația 4); $x = -3$ dă $9,\ 1,\ -7$ (rația $-8$).`,
      ],
      ans: t`$x \in \{-3,\ 1\}$`,
      traps: [
        t`Aici e progresie aritmetică: $2b = a + c$, nu $b^2 = ac$.`,
        t`Primul termen este $x^2$. Pentru $x = -3$ el e $9$, nu $-9$.`,
      ],
      f: ['pa-mijloc', 'grad2'],
    },
    {
      id: 'm7-1-4', nr: 'I.4',
      q: t`La un turneu de tenis eliminatoriu participă $128$ de jucători. După fiecare tur, rămân în concurs jumătate dintre jucători. Determinați după câte tururi rămâne în concurs un singur jucător.`,
      check: { t: 'fields', f: [{ l: t`\text{tururi}`, a: 7 }], traps: [
        { v: [8], m: t`Ai numărat valorile $128, 64, \ldots, 1$ (sunt 8). Tururile sunt trecerile dintre ele: 7.` },
        { v: [64], m: t`64 de jucători rămân după primul tur. Se cere numărul de tururi.` },
      ] },
      hint: t`Împarte la 2 de câte ori e nevoie ca să ajungi de la 128 la 1. Sau: $128 = 2^{?}$`,
      steps: [
        t`După $k$ tururi rămân $128 \cdot \left(\dfrac{1}{2}\right)^{k} = \dfrac{128}{2^k}$ jucători (progresie geometrică cu rația $\tfrac12$).`,
        t`$\dfrac{128}{2^k} = 1 \iff 2^k = 128 = 2^7 \iff k = 7$.`,
        t`Pe tururi: $128 \to 64 \to 32 \to 16 \to 8 \to 4 \to 2 \to 1$, adică 7 săgeți = 7 tururi.`,
      ],
      ans: t`După $7$ tururi`,
      traps: [t`Numărul de tururi este numărul de săgeți, nu numărul de valori. Valorile sunt 8, tururile 7.`],
      f: ['pg-termen', 'puteri'],
    },
    {
      id: 'm7-1-5', nr: 'I.5',
      q: t`În reperul cartezian $xOy$, se consideră punctele $A(-2, 5)$ și $B(4, -3)$. Determinați lungimea segmentului $AB$.`,
      check: { t: 'fields', f: [{ l: 'AB', a: 10 }], traps: [
        { v: [100], m: t`$100$ este $AB^2$. Mai trebuie extras radicalul.` },
        { v: [14], m: t`Nu aduna diferențele; ridică-le la pătrat: $\sqrt{6^2 + 8^2}$.` },
      ] },
      hint: t`$x_B - x_A$ și $y_B - y_A$, la pătrat, adunate, sub radical.`,
      steps: [
        t`$x_B - x_A = 4 - (-2) = 6$, $\ y_B - y_A = -3 - 5 = -8$.`,
        t`$AB = \sqrt{6^2 + (-8)^2} = \sqrt{36 + 64} = \sqrt{100} = 10$.`,
      ],
      ans: t`$AB = 10$`,
      traps: [
        t`$(-8)^2 = 64$, pozitiv.`,
        t`Nu te opri la $AB^2 = 100$: se cere lungimea.`,
      ],
      f: ['distanta'],
    },
    {
      id: 'm7-1-6', nr: 'I.6',
      q: t`În reperul cartezian $xOy$, determinați ecuația dreptei care trece prin punctul $A(-1, 4)$ și este paralelă cu dreapta $d$: $y = -2x + 5$.`,
      check: { t: 'line', abc: [2, 1, -2], pts: [['A', -1, 4]], par: [2, 1, -5] },
      hint: t`Aceeași pantă ca $d$, adică $-2$. Apoi dreapta prin $A$.`,
      steps: [
        t`$m_d = -2$, deci dreapta căutată are tot $m = -2$.`,
        t`$y - 4 = -2\big(x - (-1)\big) = -2(x + 1) \Rightarrow y - 4 = -2x - 2 \Rightarrow y = -2x + 2$.`,
        t`Verificare: $x = -1$ dă $y = 2 + 2 = 4$. Și $2 \neq 5$, deci nu e chiar $d$.`,
      ],
      ans: t`$y = -2x + 2$ (sau $2x + y - 2 = 0$)`,
      traps: [t`$x - (-1) = x + 1$.`],
      f: ['forme', 'paralel', 'dreapta-panta', 'pe-dreapta'],
    },
  ],
  s2: [
    {
      nr: 'II.1', intro: t`Se consideră progresia aritmetică $(a_n)_{n \geq 1}$, în care $a_1 = 2$ și suma primilor cinci termeni este egală cu $50$.`,
      parts: [
        {
          id: 'm7-2-1a', nr: 'a)',
          q: t`Determinați rația $r$ a progresiei.`,
          check: { t: 'fields', f: [{ l: 'r', a: 4 }] },
          hint: t`Scrie $S_5$ cu formula sumei, cu $a_1 = 2$ și $r$ necunoscut.`,
          steps: [
            t`$S_5 = \dfrac{\left[2a_1 + 4r\right] \cdot 5}{2} = \dfrac{(4 + 4r) \cdot 5}{2} = 10 + 10r$.`,
            t`$10 + 10r = 50 \Rightarrow r = 4$.`,
            t`Verificare: $2 + 6 + 10 + 14 + 18 = 50$.`,
          ],
          ans: t`$r = 4$`,
          note: t`Scurtătură: suma a 5 termeni este $5 \cdot a_3$ (termenul din mijloc), deci $a_3 = 10 = 2 + 2r$.`,
          traps: [t`$(n - 1)r = 4r$ pentru $n = 5$.`],
          f: ['pa-suma'],
        },
        {
          id: 'm7-2-1b', nr: 'b)',
          q: t`Calculați suma primilor $20$ de termeni ai progresiei aritmetice.`,
          check: { t: 'fields', f: [{ l: 'S_{20}', a: 800 }], traps: [
            { v: [840], m: t`În formulă apare $19r$, nu $20r$.` },
          ] },
          hint: t`$a_1 = 2$, $r = 4$, $n = 20$.`,
          steps: [
            t`$S_{20} = \dfrac{\left[2 \cdot 2 + 19 \cdot 4\right] \cdot 20}{2} = 80 \cdot 10 = 800$.`,
          ],
          ans: t`$S_{20} = 800$`,
          traps: [t`$19 \cdot 4 = 76$, iar $4 + 76 = 80$.`],
          f: ['pa-suma'],
        },
        {
          id: 'm7-2-1c', nr: 'c)',
          q: t`Andrei afirmă că numărul $2026$ este termen al progresiei. Are Andrei dreptate? Justificați răspunsul.`,
          check: { t: 'mc', c: 0, o: [
            [t`Da: $2026 = a_{507}$.`],
            [t`Da: $2026 = a_{506}$.`, t`Verifică: $a_{506} = 2 + 505 \cdot 4 = 2022$.`],
            [t`Nu: ecuația $a_n = 2026$ nu are soluție naturală.`, t`Rezolvă $4n - 2 = 2026$: $n = 507$, care e natural.`],
            [t`Nu: $2026$ nu se împarte la $4$.`, t`Termenii nu sunt multipli de 4: sunt de forma $4n - 2$ (2, 6, 10, …).`],
          ] },
          hint: t`Scrie termenul general $a_n$ și rezolvă ecuația $a_n = 2026$. Dacă $n$ iese natural nenul, Andrei are dreptate.`,
          steps: [
            t`$a_n = a_1 + (n - 1)r = 2 + 4(n - 1) = 4n - 2$.`,
            t`$4n - 2 = 2026 \iff 4n = 2028 \iff n = 507$.`,
            t`$507 \in \mathbb{N}^*$, deci $2026 = a_{507}$ și Andrei are dreptate.`,
          ],
          ans: t`Da, $2026 = a_{507}$.`,
          traps: [
            t`Un simplu „Da” nu ia punctaj. Justificarea este ecuația $a_n = 2026$ cu soluția $n$ natural nenul.`,
            t`Dacă $n$ ar fi ieșit fracție (de exemplu $506{,}5$), răspunsul era „Nu”.`,
          ],
          f: ['pa-termen'],
        },
      ],
    },
    {
      nr: 'II.2', intro: t`Se consideră progresia geometrică $(b_n)_{n \geq 1}$ cu termeni pozitivi, în care $b_1 = 4$ și $b_3 = 36$.`,
      parts: [
        {
          id: 'm7-2-2a', nr: 'a)',
          q: t`Determinați rația $q$ a progresiei geometrice.`,
          check: { t: 'fields', f: [{ l: 'q', a: 3 }], traps: [
            { v: [-3], m: t`Cu $q = -3$ ai $b_2 = -12$, negativ. Enunțul cere termeni pozitivi.` },
            { v: [9], m: t`$9$ este $q^2$. Mai extrage radicalul.` },
          ] },
          hint: t`$b_3 = b_1 \cdot q^2$.`,
          steps: [
            t`$b_3 = b_1 q^2 \Rightarrow 36 = 4q^2 \Rightarrow q^2 = 9 \Rightarrow q = 3$ sau $q = -3$.`,
            t`Termenii sunt pozitivi. Cu $q = -3$, $b_2 = -12 < 0$, deci $q = 3$.`,
          ],
          ans: t`$q = 3$`,
          traps: [t`Scrie de ce elimini $q = -3$ (termeni pozitivi). Fără justificare pierzi puncte.`],
          f: ['pg-termen'],
        },
        {
          id: 'm7-2-2b', nr: 'b)',
          q: t`Calculați suma primilor patru termeni ai progresiei geometrice.`,
          check: { t: 'fields', f: [{ l: 'S_4', a: 160 }] },
          hint: t`$4,\ 12,\ 36,\ \ldots$`,
          steps: [
            t`Termenii: $4,\ 12,\ 36,\ 108$, cu suma $160$.`,
            t`Cu formula: $S_4 = 4 \cdot \dfrac{3^4 - 1}{3 - 1} = 4 \cdot \dfrac{80}{2} = 160$.`,
          ],
          ans: t`$S_4 = 160$`,
          traps: [t`$3^4 = 81$, deci în formulă apare $81 - 1 = 80$.`],
          f: ['pg-suma'],
        },
        {
          id: 'm7-2-2c', nr: 'c)',
          q: t`O progresie aritmetică $(c_n)_{n \geq 1}$ verifică relațiile $c_1 = b_1$ și $c_2 = b_2$. Calculați suma primilor $10$ termeni ai progresiei aritmetice.`,
          check: { t: 'fields', f: [{ l: 'S_{10}', a: 400 }], traps: [
            { v: [1480], m: t`$c_2 = b_2 = 12$, nu $36$ (acela e $b_3$).` },
          ] },
          hint: t`$c_1 = 4$, $c_2 = b_2 = 12$. Rația progresiei aritmetice este $c_2 - c_1$.`,
          steps: [
            t`$c_1 = b_1 = 4$, $c_2 = b_2 = 4 \cdot 3 = 12$.`,
            t`Rația progresiei aritmetice: $r = c_2 - c_1 = 8$.`,
            t`$S_{10} = \dfrac{\left[2 \cdot 4 + 9 \cdot 8\right] \cdot 10}{2} = 80 \cdot 5 = 400$.`,
          ],
          ans: t`$S_{10} = 400$`,
          traps: [
            t`Progresia $(c_n)$ e aritmetică: rația ei este o diferență ($c_2 - c_1$), nu un raport.`,
            t`Nu folosi $q = 3$ în progresia $(c_n)$. Sunt două progresii diferite, cu aceiași primi doi termeni.`,
          ],
          f: ['pa-termen', 'pa-suma', 'pg-termen'],
        },
      ],
    },
    {
      nr: 'II.3', intro: t`În reperul cartezian $xOy$, se consideră punctele $A(-1, -1)$, $B(3, 1)$ și $C(a, 4)$.`,
      parts: [
        {
          id: 'm7-2-3a', nr: 'a)',
          q: t`Determinați coordonatele mijlocului $M$ al segmentului $AB$.`,
          check: { t: 'fields', f: [{ l: 'x_M', a: 1 }, { l: 'y_M', a: 0 }] },
          hint: t`Media coordonatelor.`,
          steps: [t`$M\left(\dfrac{-1 + 3}{2}, \dfrac{-1 + 1}{2}\right) = M(1, 0)$.`],
          ans: t`$M(1, 0)$`,
          traps: [t`$-1 + 3 = 2$, nu $4$.`],
          f: ['mijloc'],
        },
        {
          id: 'm7-2-3b', nr: 'b)',
          q: t`Determinați numărul real $a$ pentru care triunghiul $ABC$ este isoscel, cu $CA = CB$.`,
          check: { t: 'fields', f: [{ l: 'a', a: -1 }] },
          hint: t`$CA^2 = CB^2$, cu formula distanței.`,
          steps: [
            t`$CA^2 = (a + 1)^2 + (4 + 1)^2 = (a + 1)^2 + 25$.`,
            t`$CB^2 = (a - 3)^2 + (4 - 1)^2 = (a - 3)^2 + 9$.`,
            t`$a^2 + 2a + 1 + 25 = a^2 - 6a + 9 + 9 \iff 2a + 26 = -6a + 18 \iff 8a = -8 \iff a = -1$.`,
            t`Verificare: $C(-1, 4)$, $CA = 5$, $CB = \sqrt{16 + 9} = 5$. $A$, $B$, $C$ nu sunt coliniare ($AC$ e verticală, $B$ nu e pe ea), deci chiar e triunghi.`,
          ],
          ans: t`$a = -1$`,
          fig: { v: [-3, 5, -2, 6], pts: [['A', -1, -1, 'sw'], ['B', 3, 1, 'se'], ['C', -1, 4, 'nw']], segs: [['A', 'B', 'soft'], ['C', 'A', 'acc'], ['C', 'B', 'acc']] },
          traps: [
            t`$x_C - x_A = a - (-1) = a + 1$.`,
            t`$4 - (-1) = 5$, deci $5^2 = 25$.`,
          ],
          f: ['distanta', 'egal-dist', 'binom'],
        },
        {
          id: 'm7-2-3c', nr: 'c)',
          q: t`Determinați numărul real $a$ pentru care dreapta $CM$ este paralelă cu dreapta $OB$.`,
          check: { t: 'fields', f: [{ l: 'a', a: 13 }], traps: [
            { v: [7 / 3], m: t`Panta lui $OB$ este $\tfrac{1}{3}$, nu $3$: $\dfrac{y_B - y_O}{x_B - x_O} = \dfrac{1}{3}$.` },
          ] },
          hint: t`$O$ este originea, $O(0, 0)$. Calculează $m_{OB}$ și $m_{CM}$, cu $M(1, 0)$.`,
          steps: [
            t`$m_{OB} = \dfrac{1 - 0}{3 - 0} = \dfrac{1}{3}$.`,
            t`$m_{CM} = \dfrac{4 - 0}{a - 1} = \dfrac{4}{a - 1}$, cu $a \neq 1$.`,
            t`$\dfrac{4}{a - 1} = \dfrac{1}{3} \iff a - 1 = 12 \iff a = 13$.`,
            t`$M$ nu e pe $OB$ (pe $OB$, pentru $x = 1$ avem $y = \tfrac13 \neq 0$), deci dreptele sunt diferite.`,
          ],
          ans: t`$a = 13$`,
          fig: { v: [-1, 14, -1, 5], pts: [['O', 0, 0, 'sw'], ['B', 3, 1, 'n'], ['M', 1, 0, 'se'], ['C', 13, 4, 'se']], lines: [[1, -3, 0, 'OB', 0.55, 'a'], [1, -3, -1, 'CM', 0.72, 'b']] },
          traps: [t`$O$ nu apare în listă, dar e originea reperului: $O(0, 0)$.`],
          f: ['panta', 'paralel'],
        },
      ],
    },
  ],
};

export const MODELS = [M4, M6, M7];

// Capcanele care apar în mai multe modele; refs = id-urile exercițiilor.
export const COMMON_TRAPS = [
  { g: 'Logică', items: [
    { t: t`Negația lui „orice” este „există … care nu”, nu „niciun”. Partea care descrie obiectele (număr natural divizibil cu 6, număr prim) rămâne neschimbată.`, refs: ['m4-1-1', 'm7-1-1'] },
    { t: t`Negația lui „există” este „oricare ar fi … nu”. Se schimbă și cuantificatorul, și proprietatea.`, refs: ['m6-1-1'] },
    { t: t`Implicația e falsă doar în cazul $1 \to 0$. Cu ipoteza falsă, implicația e adevărată.`, refs: ['m6-1-2', 'm7-1-2'] },
    { t: t`Echivalența e adevărată când valorile sunt egale ($1 \leftrightarrow 1$ sau $0 \leftrightarrow 0$).`, refs: ['m4-1-2'] },
  ] },
  { g: 'Progresii', items: [
    { t: t`Trei termeni consecutivi: aritmetică $2b = a + c$, geometrică $b^2 = ac$. Citește de două ori ce fel de progresie e.`, refs: ['m4-1-3', 'm6-1-3', 'm7-1-3'] },
    { t: t`$u^2 = v^2$ înseamnă $u = \pm v$. Cine ia radical „direct” pierde o soluție.`, refs: ['m6-1-3'] },
    { t: t`Coeficientul lui $r$ (sau exponentul lui $q$) este indicele minus 1: $a_n = a_1 + (n-1)r$, $b_n = b_1 q^{n-1}$, iar în $S_n$ apare $(n-1)r$.`, refs: ['m4-2-1a', 'm4-2-1b', 'm6-2-1b', 'm7-2-1b', 'm4-2-2c'] },
    { t: t`„În total” cere o sumă, nu ultimul termen. „După câte tururi” numără pașii, nu valorile.`, refs: ['m4-1-4', 'm7-1-4'] },
    { t: t`Dobânda compusă: se înmulțește cu $1{,}1$ în fiecare an. Nu aduni aceeași dobândă de trei ori.`, refs: ['m6-1-4'] },
    { t: t`Condițiile din enunț („rația pozitivă”, „termeni pozitivi”) elimină o soluție. Scrie explicit de ce o elimini.`, refs: ['m6-2-2a', 'm7-2-2a'] },
    { t: t`„Cel mai mare $n$”: verifici $n$ și $n + 1$ și spui de ce suma crește.`, refs: ['m4-2-1c'] },
    { t: t`„Arătați că” și „Justificați” cer calculul general. Un exemplu numeric sau un simplu „Da” nu ajung.`, refs: ['m6-2-1c', 'm7-2-1c'] },
  ] },
  { g: 'Geometrie analitică', items: [
    { t: t`Mijloc sau capăt? Dacă știi mijlocul și un capăt, folosește $x_B = 2x_M - x_A$.`, refs: ['m4-1-5'] },
    { t: t`Semnele la coordonate negative: $y - (-2) = y + 2$, $x - (-1) = x + 1$.`, refs: ['m4-1-6', 'm7-1-6', 'm6-2-3b'] },
    { t: t`Paralele înseamnă aceeași pantă. Panta e coeficientul lui $x$ din $y = mx + n$, nu termenul liber.`, refs: ['m4-1-6', 'm7-1-6', 'm4-2-3c', 'm6-2-3c', 'm7-2-3c'] },
    { t: t`$CA = CB$: egalezi pătratele. Termenii cu $a^2$ se reduc, iar ecuația devine de gradul I.`, refs: ['m4-2-3b', 'm7-2-3b'] },
    { t: t`Coliniare: $m_{AB} = m_{AC}$. Verifică rezultatul și cu $m_{BC}$.`, refs: ['m6-2-3b'] },
    { t: t`Verifică ecuația unei drepte înlocuind punctele date. Durează 20 de secunde și prinde aproape orice greșeală de semn.`, refs: ['m4-2-3a', 'm6-1-6'] },
  ] },
];

// Grupurile: același exercițiu din cele trei modele, unul după altul.
export const GROUPS = {
  'I.1': { t: 'Negarea unei propoziții', m: t`„Orice” devine „există”, „există” devine „oricare ar fi”, apoi negi doar proprietatea. Ce descrie obiectele (număr prim, număr real) rămâne la fel.` },
  'I.2': { t: 'Valoarea de adevăr a unei propoziții compuse', m: t`Scrii valoarea fiecărei propoziții simple (1 sau 0), apoi calculezi din paranteză spre exterior, cu tabelul de adevăr.` },
  'I.3': { t: 'Trei termeni consecutivi ai unei progresii', m: t`Aritmetică: $2b = a + c$. Geometrică: $b^2 = a \cdot c$. Rezolvi ecuația și verifici fiecare valoare în cei trei termeni.` },
  'I.4': { t: 'Problemă din viața de zi cu zi', m: t`„De $k$ ori mai mult” sau „jumătate” înseamnă progresie geometrică. Apoi citești ce se cere: un termen, o sumă sau un număr de pași.` },
  'I.5': { t: 'Mijlocul unui segment și distanța', m: t`Mijlocul: media coordonatelor. Distanța: $\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.` },
  'I.6': { t: 'Ecuația unei drepte', m: t`Afli panta (de la dreapta paralelă sau din două puncte), apoi scrii $y - y_0 = m(x - x_0)$ și verifici cu punctele date.` },
  'II.1 a)': { t: 'Progresia aritmetică: rația și primul termen', m: t`Scrii termenii dați cu $a_1$ și $r$ ($a_n = a_1 + (n-1)r$) și rezolvi ecuațiile.` },
  'II.1 b)': { t: 'Progresia aritmetică: suma primilor n termeni', m: t`$S_n = \dfrac{\left[2a_1 + (n-1)r\right] n}{2}$, cu $(n - 1)r$, nu $nr$.` },
  'II.1 c)': { t: 'Progresia aritmetică: termenul general și suma, folosite mai departe', m: t`Scrii $a_n$ sau $S_n$ în funcție de $n$, apoi pui condiția din enunț. La „arătați” și „justificați” se cere calculul general.` },
  'II.2 a)': { t: 'Progresia geometrică: rația', m: t`Scrii termenii cu $b_1$ și $q$ ($b_n = b_1 q^{n-1}$). Folosește condițiile de semn din enunț ca să elimini o soluție.` },
  'II.2 b)': { t: 'Progresia geometrică: suma primilor n termeni', m: t`Când sunt puțini termeni, îi scrii și îi aduni; altfel $S_n = b_1 \dfrac{q^n - 1}{q - 1}$.` },
  'II.2 c)': { t: 'Progresia geometrică: termenul general, folosit mai departe', m: t`Scrii $b_n$ ca putere și egalezi exponenții. Dacă apare o progresie aritmetică nouă, rația ei este o diferență.` },
  'II.3 a)': { t: 'Mijlocul segmentului sau ecuația dreptei AB', m: t`Mijlocul: media coordonatelor. Dreapta $AB$: panta $m_{AB}$, apoi $y - y_A = m_{AB}(x - x_A)$.` },
  'II.3 b)': { t: 'Parametrul a: distanțe egale sau puncte coliniare', m: t`$CA = CB$: egalezi pătratele distanțelor. Coliniare: egalezi pantele $m_{AB} = m_{AC}$.` },
  'II.3 c)': { t: 'Parametrul a: drepte paralele', m: t`Panta lui $CM$, scrisă cu $a$, este egală cu panta dreptei date.` },
};
