/* ============================================================
   TOPIC som-03 — Part 2: sections 7–11
   Bridge to bending stress, nine solved problems, applications,
   formula summary and common mistakes.
   ============================================================ */

window.SOM03.sections.push(
{
  id: "gateway",
  title: "Where This Leads — From Diagrams to Design",
  sub: "The SFD and BMD are not the end of the calculation; they are the input to every beam check that follows.",
  html: String.raw`
<p>You can now find the internal shear and moment at every section of a determinate beam. That is a complete solution of the statics problem — but statics is only half of structural design. The diagrams become useful when they are fed into the stress, deflection and detailing calculations that follow.</p>

<h3>1. Bending stress — Module 05</h3>
<p>The normal stress at a distance y from the neutral axis is \(\sigma=My/I\). The BMD gives M at every section; the section property I and the distance y give the stress. The maximum bending stress in the beam occurs at the section of maximum moment and at the extreme fibre. The BMD therefore tells you immediately where the beam is most highly stressed.</p>

<h3>2. Shear stress — Module 06</h3>
<p>The transverse shear stress is \(\tau=VQ/(Ib)\). The SFD supplies V; the section geometry supplies Q, I and b. In a rectangular section the shear stress is parabolic, with its maximum at the neutral axis. In an I-section the web carries most of the shear. The SFD tells you which sections need the most shear reinforcement.</p>

<h3>3. Deflection — Module 09</h3>
<p>The curvature of the beam is \(M/EI\), so the entire deflected shape is obtained by integrating the BMD twice. The differential equation is \(EI\,y''=M\). The BMD is therefore not just a design aid for strength: it is the loading diagram for the deflection calculation. A beam with a large moment over a long length deflects more, even if its maximum moment is modest.</p>

<h3>4. Reinforcement detailing</h3>
<p>In a reinforced-concrete beam, steel is placed on the tension face. The BMD shows whether that face is at the bottom (sagging) or the top (hogging). Over a support of a continuous beam the moment is hogging, so top steel is required; at midspan it is sagging, so bottom steel is required. The point of contraflexure is where the moment changes sign and the tension face switches — a natural place to curtail bars. The SFD controls stirrup spacing: close near the supports, wider near midspan.</p>

<h3>5. Moving loads and influence lines</h3>
<p>A bridge girder must be safe for every position of a vehicle. Each position produces a different BMD. The envelope of all possible diagrams gives the maximum sagging moment, the maximum hogging moment and the maximum shear at each section. Influence lines are the systematic way to construct that envelope, and they are built directly on the ideas of this module.</p>

<h3>6. Indeterminate beams and frames</h3>
<p>A continuous beam or a portal frame cannot be solved by statics alone. The force method, slope-deflection, moment distribution and matrix stiffness methods all produce a BMD as their primary output. The sign conventions, the relation \(V=dM/dx\), and the idea of contraflexure carry over unchanged. In fact, the point of contraflexure is often used to simplify the analysis of a continuous beam into a series of determinate segments.</p>

<h3>7. Plastic analysis</h3>
<p>At collapse, a ductile steel beam forms plastic hinges where the moment reaches the plastic moment \(M_p\). The collapse mechanism is read from the BMD: hinges form at the maximum moment locations and at the supports. The same diagrams, reinterpreted in the plastic range, give the collapse load.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Next module</b>
    <p><strong>Module 04 — Principal Stresses &amp; Mohr's Circle</strong> moves from a single normal stress to a general two-dimensional stress state. You will learn how normal and shear stresses transform with the orientation of the plane, how to find the principal planes, and how to construct Mohr's circle. The shear force and bending moment you have just computed are the loads that create those stresses.</p>
  </div>
</div>
`
},

{
  id: "problems",
  title: "Solved Numerical Problems",
  sub: "Nine problems in four tiers — basic, intermediate, advanced and competitive — each with reactions, diagrams, checks and interpretation.",
  html: String.raw`
<p>Work each problem on paper before opening the solution. In every case: draw the free-body diagram, find the reactions, then write V(x) and M(x) interval by interval. Finish by checking that the diagrams close and that the peak moment agrees with the area under the shear diagram.</p>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 1</span><span class="pt">Simply supported beam with a central point load</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Span</span><span class="v">6.0 m</span></div>
      <div><span class="k">Central load</span><span class="v">40 kN</span></div>
      <div><span class="k">Supports</span><span class="v">Pin at A, roller at B</span></div>
    </div>
    <p><strong>Required:</strong> the reactions, the maximum shear, the maximum bending moment and its location, and the SFD and BMD.</p>
    <details class="sol" open>
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>By symmetry, \(R_A=R_B=40/2=\) <strong>20 kN</strong>. Check: \(20+20=40\) kN ✓.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Shear, taking x from A:
          <div class="math-block">\[ V=+20\ \text{kN}\ (0&lt;x&lt;3),\qquad V=20-40=-20\ \text{kN}\ (3&lt;x&lt;6) \]</div>
          The shear jumps downward by 40 kN at midspan.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Moment:
          <div class="math-block">\[ M=20x\ (0\le x\le3),\qquad M=20x-40(x-3)=120-20x\ (3\le x\le6) \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>At midspan: \(M=20\times3=\) <strong>60 kN·m</strong>. At B: \(120-20\times6=0\) ✓. The maximum moment is at midspan because the shear changes sign there.</div></div>
        <div class="answer"><span class="al">Answer</span> \(R_A=R_B=\) <b>20 kN</b>; \(V_{max}=\) <b>20 kN</b>; \(M_{max}=\) <b>60 kN·m</b> at midspan. The SFD is a rectangle of height 20 kN; the BMD is a triangle peaking at 60 kN·m.
          <div class="interpret">Area check: the left half of the SFD is a rectangle 20 kN × 3 m = 60 kN·m, equal to the moment at midspan. The result \(M_{max}=WL/4=40\times6/4=60\) kN·m follows from the standard formula. The bending moment is sagging everywhere, so bottom steel would be required throughout.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 2</span><span class="pt">Cantilever carrying a uniformly distributed load</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Length</span><span class="v">4.0 m</span></div>
      <div><span class="k">UDL</span><span class="v">10 kN/m</span></div>
      <div><span class="k">Support</span><span class="v">Fixed at A; free at B</span></div>
    </div>
    <p><strong>Required:</strong> the fixing reaction and moment, the maximum shear, the maximum bending moment, and the shapes of the two diagrams.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Total load \(=wL=10\times4=\) <strong>40 kN</strong>. The vertical reaction at A is 40 kN upward.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>The resultant acts at mid-length, 2 m from A. Fixing moment:
          <div class="math-block">\[ M_A=-(10\times4)\times2=-\mathbf{80\ kN\cdot m}\quad(\text{hogging}) \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Measure x from the free end B. The only load beyond the section is the UDL on length x:
          <div class="math-block">\[ V=wx=10x,\qquad M=-\frac{wx^2}{2}=-5x^2 \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>At B (x = 0): V = 0 and M = 0. At A (x = 4 m): \(V=40\) kN and \(M=-5\times16=-80\) kN·m. The SFD is a triangle; the BMD is a parabola below the axis.</div></div>
        <div class="answer"><span class="al">Answer</span> Reaction <b>40 kN</b>; fixing moment <b>80 kN·m hogging</b>; \(V_{max}=\) <b>40 kN</b> at A; \(M_{max}=\) <b>−80 kN·m</b> at A.
          <div class="interpret">The top fibres at the fixed end are in tension, which is why a cantilever needs its main steel at the top near the support. The moment is zero at the free end because nothing acts beyond it. Check by the area method: the SFD triangle has area \(\tfrac12(40)(4)=80\) kN·m, equal to the change in moment from the free end to the support.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 3</span><span class="pt">Simply supported beam with a full-span UDL</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Span</span><span class="v">8.0 m</span></div>
      <div><span class="k">UDL</span><span class="v">12 kN/m</span></div>
      <div><span class="k">Supports</span><span class="v">Simply supported</span></div>
    </div>
    <p><strong>Required:</strong> the reactions, the shear equation, the maximum bending moment and the location of zero shear.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Total load \(=12\times8=96\) kN. By symmetry, \(R_A=R_B=\) <strong>48 kN</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Shear:
          <div class="math-block">\[ V=48-12x \]</div>
          At A: +48 kN; at B: \(48-96=-48\) kN. Zero where \(48-12x=0\), i.e. <strong>x = 4 m</strong> (midspan).</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Moment:
          <div class="math-block">\[ M=48x-\frac{12x^2}{2}=48x-6x^2 \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>At x = 4 m: \(M=48(4)-6(16)=192-96=\) <strong>96 kN·m</strong>. At B: \(48(8)-6(64)=384-384=0\) ✓.</div></div>
        <div class="answer"><span class="al">Answer</span> \(R_A=R_B=\) <b>48 kN</b>; \(V_{max}=\) <b>48 kN</b> at the supports; \(M_{max}=\) <b>96 kN·m</b> at midspan. This agrees with \(wL^2/8=12\times64/8=96\) kN·m.
          <div class="interpret">The shear diagram is a straight line crossing zero at midspan; the BMD is a parabola. Area check: the left triangle of the SFD has area \(\tfrac12(48)(4)=96\) kN·m. The maximum moment is sagging, so the main steel goes at the bottom.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 1</span><span class="pt">Simply supported beam with an offset point load</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Span</span><span class="v">10.0 m</span></div>
      <div><span class="k">Load</span><span class="v">60 kN at 4.0 m from A</span></div>
      <div><span class="k">Supports</span><span class="v">Simply supported</span></div>
    </div>
    <p><strong>Required:</strong> the reactions, the maximum shear, the maximum bending moment and its location.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Take moments about A. The load is 4 m from A and 6 m from B:
          <div class="math-block">\[ R_B\times10=60\times4\quad\Longrightarrow\quad R_B=\mathbf{24\ kN} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Vertical equilibrium: \(R_A=60-24=\) <strong>36 kN</strong>. Check moments about B: \(36\times10-60\times6=360-360=0\) ✓.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Shear:
          <div class="math-block">\[ V=+36\ \text{kN}\ (0&lt;x&lt;4),\qquad V=36-60=-24\ \text{kN}\ (4&lt;x&lt;10) \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Moment under the load: \(M=36\times4=\) <strong>144 kN·m</strong>. The standard formula gives \(Wab/L=60\times4\times6/10=144\) kN·m ✓. For \(x>4\): \(M=36x-60(x-4)=240-24x\), which is zero at x = 10 m ✓.</div></div>
        <div class="answer"><span class="al">Answer</span> \(R_A=\) <b>36 kN</b>, \(R_B=\) <b>24 kN</b>; \(V_{max}=\) <b>36 kN</b>; \(M_{max}=\) <b>144 kN·m</b> under the load at x = 4 m.
          <div class="interpret">The maximum moment is not at midspan: it is under the load, where the shear jumps from +36 to −24. The larger reaction is at the support nearer the load (A), which is why the left segment of the BMD is steeper. The bending moment is sagging throughout.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 2</span><span class="pt">Overhanging beam with a span load and an end load</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Supports</span><span class="v">A at 0 m, B at 8 m</span></div>
      <div><span class="k">Overhang</span><span class="v">B to C, 2 m</span></div>
      <div><span class="k">Load at midspan of AB</span><span class="v">40 kN at x = 4 m</span></div>
      <div><span class="k">Load at C</span><span class="v">20 kN at x = 10 m</span></div>
    </div>
    <p><strong>Required:</strong> the reactions, the SFD and BMD, the maximum sagging and hogging moments, and the point of contraflexure.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Take moments about A:
          <div class="math-block">\[ R_B\times8=40\times4+20\times10=160+200=360\quad\Longrightarrow\quad R_B=\mathbf{45\ kN} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Vertical equilibrium: \(R_A=40+20-45=\) <strong>15 kN</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Shear:
          <div class="math-block">\[ V=+15\ (0&lt;x&lt;4),\qquad V=15-40=-25\ (4&lt;x&lt;8),\qquad V=-25+45=+20\ (8&lt;x&lt;10) \]</div>
          At C the 20 kN load brings the shear back to zero.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Moment values:
          <div class="math-block">\[ M_A=0,\quad M(4)=15\times4=\mathbf{+60\ kN\cdot m},\quad M_B=15\times8-40\times4=\mathbf{-40\ kN\cdot m},\quad M_C=0 \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>Contraflexure between x = 4 and x = 8:
          <div class="math-block">\[ M(x)=15x-40(x-4)=160-25x=0\quad\Longrightarrow\quad x=\mathbf{6.4\ m} \]</div></div></div>
        <div class="answer"><span class="al">Answer</span> \(R_A=\) <b>15 kN</b>, \(R_B=\) <b>45 kN</b>. Maximum sagging <b>+60 kN·m</b> at x = 4 m; maximum hogging <b>−40 kN·m</b> at B; contraflexure at <b>x = 6.4 m</b>.
          <div class="interpret">The beam sags in the main span and hogs over the support because the end load pulls the overhang down. The BMD crosses zero at 6.4 m, where the tension face switches from bottom to top. Reinforcement must follow that switch. Check: at C the moment is zero because no force acts beyond the free end.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 1</span><span class="pt">Part-span UDL plus a point load</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Span</span><span class="v">10.0 m</span></div>
      <div><span class="k">UDL</span><span class="v">5 kN/m over the first 6 m</span></div>
      <div><span class="k">Point load</span><span class="v">20 kN at x = 8 m</span></div>
      <div><span class="k">Supports</span><span class="v">Simply supported</span></div>
    </div>
    <p><strong>Required:</strong> the reactions, the shear equation in each interval, the maximum bending moment and its location.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>UDL resultant \(=5\times6=30\) kN at x = 3 m. Take moments about A:
          <div class="math-block">\[ R_B\times10=30\times3+20\times8=90+160=250\quad\Longrightarrow\quad R_B=\mathbf{25\ kN} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Vertical equilibrium: \(R_A=50-25=\) <strong>25 kN</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Shear:
          <div class="math-block">\[ V=25-5x\ (0&lt;x&lt;6);\quad V=25-30=-5\ (6&lt;x&lt;8);\quad V=-5-20=-25\ (8&lt;x&lt;10) \]</div>
          Zero shear where \(25-5x=0\), i.e. <strong>x = 5 m</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Maximum moment at x = 5 m:
          <div class="math-block">\[ M=25(5)-\frac{5(5)^2}{2}=125-62.5=\mathbf{62.5\ kN\cdot m} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>Check other boundaries: \(M(6)=25(6)-5(36)/2=150-90=60\) kN·m; \(M(8)=25(8)-30(5)=200-150=50\) kN·m; \(M(10)=0\) ✓. The peak is indeed at x = 5 m.</div></div>
        <div class="answer"><span class="al">Answer</span> \(R_A=R_B=\) <b>25 kN</b>; \(M_{max}=\) <b>62.5 kN·m</b> at x = 5 m. The shear is zero at 5 m, inside the loaded length.
          <div class="interpret">The maximum moment is not at the point load (50 kN·m) nor at the end of the UDL (60 kN·m); it is where the shear first reaches zero. This is the practical meaning of \(V=dM/dx\). The shear just to the right of the point load is −25 kN, so the BMD falls linearly to zero at B.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 2</span><span class="pt">Beam with an applied couple — the moment jump</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Span</span><span class="v">8.0 m</span></div>
      <div><span class="k">Point load</span><span class="v">40 kN at x = 6 m</span></div>
      <div><span class="k">Applied couple</span><span class="v">40 kN·m clockwise at x = 2 m</span></div>
      <div><span class="k">Supports</span><span class="v">Simply supported</span></div>
    </div>
    <p><strong>Required:</strong> the reactions, the BMD including the jump at the couple, and the maximum bending moment.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Take moments about A. The clockwise couple is negative in the counter-clockwise-positive equation:
          <div class="math-block">\[ R_B\times8-40\times6-40=0\quad\Longrightarrow\quad R_B=\mathbf{35\ kN} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Vertical equilibrium: \(R_A=40-35=\) <strong>5 kN</strong>. The couple does not change the vertical reactions because it has no vertical resultant, but it does shift them: without the couple the reactions would be 10 kN and 30 kN.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Shear is constant at +5 kN from A to the point load, then −35 kN to B. The couple at x = 2 m does not affect the SFD.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Moment just left of the couple: \(M=5\times2=10\) kN·m. The clockwise couple produces a positive (sagging) jump of 40 kN·m, so just right of it \(M=10+40=50\) kN·m.</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>At the point load: \(M=5\times6+40=70\) kN·m. From x = 6 to 8 the shear is −35 kN, so \(M=70-35(x-6)\), which is zero at x = 8 ✓.</div></div>
        <div class="answer"><span class="al">Answer</span> \(R_A=\) <b>5 kN</b>, \(R_B=\) <b>35 kN</b>; BMD jumps from <b>10</b> to <b>50 kN·m</b> at x = 2 m; \(M_{max}=\) <b>70 kN·m</b> at x = 6 m.
          <div class="interpret">The vertical jump in the BMD is the signature of an applied couple; the SFD is unaffected. In a frame, a bracket or a cantilever stub delivers exactly such a couple to the beam, and the jump must be drawn explicitly. A common error is to draw the BMD continuously through the couple, which underestimates the moment on one side.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 1</span><span class="pt">UDL plus point load — locating the true peak</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Span</span><span class="v">12.0 m</span></div>
      <div><span class="k">UDL</span><span class="v">5 kN/m over the whole span</span></div>
      <div><span class="k">Point load</span><span class="v">36 kN at x = 4 m</span></div>
      <div><span class="k">Supports</span><span class="v">Simply supported</span></div>
    </div>
    <p><strong>Required:</strong> the reactions, the shear diagram, the maximum bending moment and a comment on the location of zero shear.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>UDL resultant \(=5\times12=60\) kN at x = 6 m. Take moments about A:
          <div class="math-block">\[ R_B\times12=60\times6+36\times4=360+144=504\quad\Longrightarrow\quad R_B=\mathbf{42\ kN} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Vertical equilibrium: \(R_A=60+36-42=\) <strong>54 kN</strong>. Check moments about B: \(54\times12-60\times6-36\times8=648-360-288=0\) ✓.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Shear:
          <div class="math-block">\[ V=54-5x\ (0&lt;x&lt;4);\qquad V=54-36-5x=18-5x\ (4&lt;x&lt;12) \]</div>
          Just left of the load: \(54-20=+34\) kN. Just right: \(18-20=-2\) kN. The load makes the shear jump across zero.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Solve V = 0 in each interval. For \(0&lt;x&lt;4\): \(x=10.8\) m, outside the interval. For \(4&lt;x&lt;12\): \(x=3.6\) m, outside the interval. So the shear does not pass smoothly through zero; it jumps from +34 to −2 at the load. The maximum moment is therefore <strong>under the load</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>
          <div class="math-block">\[ M(4)=54(4)-\frac{5(4)^2}{2}=216-40=\mathbf{176\ kN\cdot m} \]</div>
          Check at B: \(M(12)=54(12)-5(144)/2-36(8)=648-360-288=0\) ✓.</div></div>
        <div class="answer"><span class="al">Answer</span> \(R_A=\) <b>54 kN</b>, \(R_B=\) <b>42 kN</b>; \(M_{max}=\) <b>176 kN·m</b> at x = 4 m, directly under the point load.
          <div class="interpret">This is the competitive trap: solving \(V=0\) in each smooth interval gives no valid root, so a careless student concludes that the maximum is at a boundary and checks only the supports. The correct statement is that the shear <em>changes sign</em> at the point load, so the moment peaks there. Always check the shear on both sides of a point load.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 2</span><span class="pt">Overhang with UDL — contraflexure and equal moments</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Supports</span><span class="v">A at 0 m, B at 6 m</span></div>
      <div><span class="k">Overhang</span><span class="v">B to C, 2 m</span></div>
      <div><span class="k">Point load</span><span class="v">24 kN at x = 3 m</span></div>
      <div><span class="k">UDL on overhang</span><span class="v">12 kN/m from x = 6 to 8 m</span></div>
    </div>
    <p><strong>Required:</strong> the reactions, the maximum sagging and hogging moments, and the point of contraflexure.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>The UDL resultant is \(12\times2=24\) kN at x = 7 m. Take moments about A:
          <div class="math-block">\[ R_B\times6=24\times3+24\times7=72+168=240\quad\Longrightarrow\quad R_B=\mathbf{40\ kN} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Vertical equilibrium: \(R_A=24+24-40=\) <strong>8 kN</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Shear:
          <div class="math-block">\[ V=+8\ (0&lt;x&lt;3);\quad V=8-24=-16\ (3&lt;x&lt;6);\quad V=-16+40=+24\ (6&lt;x&lt;8) \]</div>
          On the overhang the UDL reduces the shear linearly from +24 kN at B to 0 at C.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Moments:
          <div class="math-block">\[ M(3)=8\times3=\mathbf{+24\ kN\cdot m},\qquad M_B=8\times6-24\times3=\mathbf{-24\ kN\cdot m},\qquad M_C=0 \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>Contraflexure between x = 3 and x = 6:
          <div class="math-block">\[ M(x)=8x-24(x-3)=72-16x=0\quad\Longrightarrow\quad x=\mathbf{4.5\ m} \]</div></div></div>
        <div class="answer"><span class="al">Answer</span> \(R_A=\) <b>8 kN</b>, \(R_B=\) <b>40 kN</b>; maximum sagging <b>+24 kN·m</b> at x = 3 m; maximum hogging <b>−24 kN·m</b> at B; contraflexure at <b>x = 4.5 m</b>.
          <div class="interpret">The magnitudes are equal, which is a useful design coincidence: the top and bottom reinforcement demands are balanced. On the overhang the moment is \(M=-6(8-x)^2\), a parabola with its largest magnitude at B. The contraflexure is the section where the concrete tension face changes, so it is a natural point to curtail or anchor bars.</div>
        </div>
      </div>
    </details>
  </div>
</div>
`
},

{
  id: "applications",
  title: "Practical Civil Engineering Applications",
  sub: "Where the SFD and BMD decide reinforcement, support spacing, bearing design and construction sequence.",
  html: String.raw`
<p>The two diagrams are the common language of beam design. The examples below show the decision each one controls.</p>

<h3>1. Reinforced-concrete building beams</h3>
<p>The BMD gives the design moment at every section. Bottom steel is provided where the moment is sagging, top steel where it is hogging, and the point of contraflexure marks the transition. The SFD gives the design shear, which sets the number and spacing of stirrups. In a typical continuous beam the hogging moment over a support is larger than the sagging moment at midspan, which is why top steel is often heavier near columns.</p>

<h3>2. Water-retaining walls and tanks</h3>
<p>A rectangular tank wall fixed at the base and free at the top is a vertical cantilever. Water pressure increases linearly with depth, so the load is triangular: the shear diagram is parabolic and the moment diagram is cubic. The maximum moment is at the base and the base steel must resist it. In a circular tank the wall carries hoop tension instead, and the two behaviours are combined in design.</p>

<h3>3. Culverts and box structures</h3>
<p>The top slab of a box culvert is a beam carrying earth and traffic load; the side walls are vertical slabs; the invert carries water and soil. Each member has its own BMD. At the corners the moments are hogging, so top steel is needed there, while the midspan of the top slab sags. The SFD controls the shear at the supports and the diagonal tension reinforcement.</p>

<h3>4. Bridge girders and moving loads</h3>
<p>A vehicle crossing a bridge produces a different BMD at every position. The design envelope is the maximum of all these diagrams at each section. For a simply supported girder the absolute maximum moment occurs when the heaviest axle and the resultant of the load train are equally spaced about midspan. The SFD envelope gives the maximum shear at the supports, which governs the bearings and the end anchorage.</p>

<h3>5. Crane girders and gantry beams</h3>
<p>A crane trolley is a moving point load. The maximum moment under the trolley occurs when it is near midspan; the maximum shear at the support occurs when it is close to that support. The girder is designed for both, and the fatigue detail at the welded web-to-flange connection is checked against the shear range.</p>

<h3>6. Pipe bridges and pipe supports</h3>
<p>A pipe spanning between trestles behaves as a continuous or simply supported beam under its own weight plus the water weight. The support spacing is chosen so that the bending stress and deflection remain acceptable. A UDL is the usual idealisation; at a support the pipe may be continuous, producing hogging moment and a contraflexure nearby.</p>

<h3>7. Retaining walls and basement walls</h3>
<p>The stem of a cantilever retaining wall is a vertical cantilever under triangular earth pressure. The heel and toe slabs are cantilevers under the weight of soil and concrete. The bending moment at the base of the stem determines the vertical reinforcement; the shear at the base determines whether a shear key or a thicker section is needed.</p>

<h3>8. Slabs on grade and raft foundations</h3>
<p>A raft or a slab on grade under concentrated column loads is analysed as a beam or plate on an elastic foundation. The bending moment alternates sign between columns, and the points of contraflexure define the zones of top and bottom reinforcement. Even a simple strip footing is a cantilever under upward soil pressure, with the maximum moment at the column face.</p>

<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">The design habit for this module</b>
    <p>Find the reactions, draw the SFD, then draw the BMD from the shear. Locate the peak moment at V = 0, check the areas, and mark the contraflexure. Only then compute stresses. A correct diagram makes every later step straightforward; a wrong one makes every later step wrong.</p>
  </div>
</div>
`
},

{
  id: "formulas",
  title: "Important Formulas & Shortcuts",
  sub: "A one-page revision sheet for reactions, standard diagrams, differential relations and quick checks.",
  html: String.raw`
<h3>Reactions and standard results</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Case</th><th>Reactions</th><th>V<sub>max</sub></th><th>M<sub>max</sub></th><th>Location</th></tr></thead>
  <tbody>
    <tr><td>Cantilever, end load W</td><td>R = W; M<sub>fix</sub> = WL</td><td>W</td><td>−WL</td><td>Fixed end</td></tr>
    <tr><td>Cantilever, UDL w</td><td>R = wL; M<sub>fix</sub> = wL²/2</td><td>wL</td><td>−wL²/2</td><td>Fixed end</td></tr>
    <tr><td>SSB, central load W</td><td>W/2 each</td><td>W/2</td><td>+WL/4</td><td>Midspan</td></tr>
    <tr><td>SSB, load W at a, b</td><td>Wb/L, Wa/L</td><td>max(Wb/L, Wa/L)</td><td>+Wab/L</td><td>Under load</td></tr>
    <tr><td>SSB, UDL w</td><td>wL/2 each</td><td>wL/2</td><td>+wL²/8</td><td>Midspan</td></tr>
    <tr><td>SSB, triangular 0 → w₀</td><td>w₀L/6, w₀L/3</td><td>w₀L/3</td><td>0.0642 w₀L²</td><td>x = L/√3 from light end</td></tr>
    <tr><td>Fixed beam, UDL (for reference)</td><td>wL/2 each</td><td>wL/2</td><td>−wL²/12 ends; +wL²/24 midspan</td><td>Ends and midspan</td></tr>
  </tbody>
</table>
</div>
<p class="small muted">The fixed-beam row is included for comparison only; a fixed beam is statically indeterminate to the third degree and is analysed in Part B.</p>

<h3>Differential relations and diagram shapes</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Relation</th><th>Meaning</th><th>Consequence</th></tr></thead>
  <tbody>
    <tr><td class="num">V = dM/dx</td><td>Slope of BMD equals shear</td><td>M is maximum/minimum where V = 0 or changes sign</td></tr>
    <tr><td class="num">dV/dx = −w</td><td>Slope of SFD equals minus load intensity</td><td>UDL gives a straight SFD; no load gives a horizontal SFD</td></tr>
    <tr><td class="num">d²M/dx² = −w</td><td>Curvature of BMD equals minus load intensity</td><td>UDL gives a parabolic BMD</td></tr>
    <tr><td class="num">M₂ − M₁ = ∫V dx</td><td>Area under SFD</td><td>Quick check of a BMD</td></tr>
    <tr><td class="num">V₂ − V₁ = −∫w dx</td><td>Area under load diagram</td><td>Quick check of an SFD</td></tr>
    <tr><td class="num">ΔM = area of SFD</td><td>Between two sections</td><td>Compute a peak moment without integrating</td></tr>
  </tbody>
</table>
</div>

<h3>Shape rules</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Load</th><th>SFD</th><th>BMD</th></tr></thead>
  <tbody>
    <tr><td>None</td><td>Horizontal</td><td>Straight, slope V</td></tr>
    <tr><td>Point load</td><td>Vertical jump</td><td>Kink (no jump)</td></tr>
    <tr><td>UDL</td><td>Straight, slope −w</td><td>Parabola</td></tr>
    <tr><td>Uniformly varying load</td><td>Parabola</td><td>Cubic</td></tr>
    <tr><td>Applied couple</td><td>No change</td><td>Vertical jump equal to the couple</td></tr>
  </tbody>
</table>
</div>

<h3>Shortcuts and sanity checks</h3>
<ul>
  <li><strong>Symmetry:</strong> a symmetric beam with a symmetric load has equal reactions, zero shear at midspan and the maximum moment at midspan.</li>
  <li><strong>Total load check:</strong> \(R_A+R_B=\sum W_i+\sum w_iL_i\). If not, a reaction is wrong.</li>
  <li><strong>Moment check:</strong> take moments about one support including every load; the sum must be zero.</li>
  <li><strong>Area check:</strong> the area under the SFD between a zero-moment end and the peak equals the peak moment.</li>
  <li><strong>Peak search:</strong> solve V = 0 in each interval; also check the shear on both sides of every point load, because the shear can jump across zero there.</li>
  <li><strong>Contraflexure:</strong> solve M(x) = 0 in each interval; a sign change in M is required, not just a zero.</li>
  <li><strong>Units:</strong> kN and m give kN·m. A UDL in kN/m multiplied by a length in m gives kN.</li>
  <li><strong>Cantilever sign:</strong> the bending moment at the fixed end is hogging for downward load; the top is in tension.</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Draw, then calculate</b>
    <p>Sketch the expected shape before writing equations: horizontal, linear or parabolic; jumps where loads and couples act. The sketch tells you what the algebra must produce. If the numbers disagree with the sketch, the algebra is wrong — not the physics.</p>
  </div>
</div>
`
},

{
  id: "mistakes",
  title: "Common Mistakes",
  sub: "The errors that cost marks in examinations and cause real detailing failures on site.",
  html: String.raw`
<p>Most mistakes in this topic are errors of sign, of reaction, or of shape. Each item states the error, why it happens, and the correction.</p>

<h3>1. Wrong or missing reactions</h3>
<p><strong>Wrong:</strong> drawing the SFD before finding the reactions, or assuming equal reactions for an unsymmetrical load. <strong>Right:</strong> take moments about one support, then use vertical equilibrium, then check with moments about the other support. Equal reactions require symmetry of both the beam and the load.</p>

<h3>2. Forgetting the fixing moment of a cantilever</h3>
<p>A cantilever has a vertical reaction <em>and</em> a fixing moment. Omitting the moment when computing M from the fixed end leaves a non-zero moment at the free end, which is impossible. Compute from the free end, or include the fixing moment explicitly.</p>

<h3>3. Mixing left-side and right-side sums</h3>
<p>The shear and moment from the left and from the right have opposite signs under the same convention. If you switch sides halfway through, convert the sign. The safest habit is to use one side consistently for the whole beam.</p>

<h3>4. Confusing the SFD jump with the BMD jump</h3>
<p>A <strong>point load</strong> causes a jump in the <strong>shear</strong> and a kink in the moment. A <strong>couple</strong> causes a jump in the <strong>moment</strong> and leaves the shear unchanged. Mixing the two produces diagrams that violate equilibrium.</p>

<h3>5. Assuming the maximum moment is at midspan</h3>
<p>This is true only for a symmetric load on a simply supported beam. For an offset load the peak is under the load; for a part-span UDL it is where V = 0; for an overhang it may be at the support. Always locate the peak from the shear diagram.</p>

<h3>6. Missing a zero-shear point at a point load</h3>
<p>If the shear jumps from positive to negative at a point load, the moment peaks there even though V is never exactly zero in either interval. Check the shear on both sides of every point load, not just the smooth intervals.</p>

<h3>7. Wrong parabola direction</h3>
<p>A downward UDL on a simply supported beam produces a sagging parabola that opens downward (a maximum at midspan). A cantilever UDL produces a hogging parabola that is largest at the support. Sketch the end values and the sign before drawing the curve.</p>

<h3>8. Forgetting that a free end has zero moment</h3>
<p>At a free end with no applied couple, M = 0. If your BMD does not close to zero there, a reaction, load or fixing moment is missing. At a free end with an applied couple, M equals that couple.</p>

<h3>9. Using kN and mm inconsistently</h3>
<p>If the span is in metres and the load in kN, the moment is in kN·m. If you convert the span to millimetres, convert the moment back before comparing with a formula. A factor of 1000 error is easy to miss.</p>

<h3>10. Treating a UDL resultant as acting anywhere</h3>
<p>The resultant of a uniform load acts at the centroid of the loaded length — mid-length for a full-span UDL, and mid-length of the loaded segment for a part-span UDL. For a triangular load it acts at one-third of the base from the larger end. A wrong lever arm gives wrong reactions and a wrong BMD.</p>

<h3>11. Calling any zero moment a contraflexure</h3>
<p>A point of contraflexure requires the moment to <em>change sign</em>. A moment that merely touches zero and stays positive (as at a point load in some cases) is not a contraflexure. Check the sign on both sides.</p>

<h3>12. Drawing the BMD without the SFD</h3>
<p>The BMD is the integral of the SFD. Drawing it independently invites shape errors and arithmetic slips. Draw the SFD first, then integrate it graphically; the areas give the moment values and the sign changes give the peaks.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">A five-second self-check</b>
    <p>(1) Do the reactions balance the total load? (2) Does the SFD close to zero at both ends? (3) Does the BMD close to zero at every free end? (4) Is the peak where V = 0 or changes sign? (5) Do the areas agree? Five questions catch almost every error in this topic.</p>
  </div>
</div>
`
}
);
