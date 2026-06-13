const CHAPTERS = [
  {
    id: 1,
    title: "Introduction to Statistics",
    sections: [
      {
        id: "1.1",
        title: "Introduction",
        content: `
<p>The word <strong>statistics</strong> was first used by <strong>Gottfried Achenwall</strong> in the mid-18th century as the <em>science of Statecraft</em> — the collection and use of data by the state.</p>
<ul>
<li><strong>Baron (1770):</strong> Word appeared in <em>The elements of universal erudition</em> (Yule).</li>
<li><strong>E.A.W. Zimmermann (1787):</strong> Used the term with a wider definition.</li>
<li><strong>Encyclopedia Britannica (1797):</strong> Term appeared.</li>
<li><strong>Sir John Sinclair (1791–1799):</strong> Statistical account of Scotland.</li>
</ul>
<p>In the 19th century, the meaning expanded to cover numerical data of almost any subject and its interpretation through analysis.</p>
<ul>
<li><strong>Data:</strong> Numerical facts (plural).</li>
<li><strong>Datum:</strong> A single numerical fact.</li>
</ul>
<p>In the 1920s, experimental sciences needed reliable methods for analyzing experiments and surveys. Modern statistics includes <strong>probability theory</strong> and <strong>applied mathematics</strong>. Computers make routine analysis possible but are tools for applying theory, not part of statistical theory itself.</p>
<p><strong>Formal Definition:</strong> Statistics is <em>the mathematical science of making decisions and drawing conclusions from data in situations of uncertainty</em>.</p>
<p>It involves designing experiments, collection, organization, summarization, analysis and interpretation of numerical data.</p>
<p><strong>Day-to-day usage:</strong> Numbers or facts (births, deaths, accidents).</p>
<p><strong>Scientific term:</strong> Statistics is the plural of <em>statistic</em> — a quantity calculated from sample values.</p>`
      },
      {
        id: "1.1.1",
        title: "Definitions",
        content: `
<p><strong>Example 1.1:</strong> A survey of 500 college students found 300 females. Question: Is there evidence that more students are females?</p>
<ul>
<li><strong>Population:</strong> The total group under discussion; the group to which results will be generalized. <em>Example:</em> All students in the college.</li>
<li><strong>Sample:</strong> A subset of the population chosen to draw inferences. Must be <em>representative</em>. <em>Example:</em> The 500 students surveyed.</li>
<li><strong>Ratio:</strong> The fraction A/B. <em>Example:</em> Male-to-female ratio = 200/300.</li>
<li><strong>Proportion:</strong> A special ratio of part to total. Multiplied by 100 gives percentage. <em>Example:</em> Females = 300/500 = 60%.</li>
<li><strong>Parameter:</strong> Quantity computed from a population. Fixed/constant, usually unknown. <em>Example:</em> Proportion of females in whole population.</li>
<li><strong>Statistic:</strong> Quantity computed from a sample. Varies from sample to sample. <em>Example:</em> Proportion of females in a sample.</li>
<li><strong>Sampling Variability:</strong> Different samples from the same population may differ (e.g., different numbers of females in samples of 500).</li>
<li><strong>Experiment:</strong> Study where scientist controls allocation of treatments. Every unit must be capable of receiving every treatment via an objective allocation mechanism.</li>
<li><strong>Sample Surveys:</strong> No treatments; units listed in a frame; sample selected via selection mechanism. Main difference: experiments control <em>allocation</em>, surveys control <em>selection</em>.</li>
<li><strong>Constant:</strong> Quantities that do not vary (π ≈ 3.14159, e ≈ 2.71828, 4, 25).</li>
<li><strong>Order Statistic:</strong> Data arranged in order: Y<sub>(1)</sub>, Y<sub>(2)</sub>, …, Y<sub>(n)</sub>. Y<sub>(1)</sub> = minimum, Y<sub>(n)</sub> = maximum.</li>
</ul>
<p><strong>Minimum Order Statistic (Y<sub>(1)</sub>):</strong> Smallest value. <strong>Maximum Order Statistic (Y<sub>(n)</sub>):</strong> Largest value.</p>
<p><strong>Ascending order:</strong> Increasing magnitude. <strong>Descending order:</strong> Decreasing magnitude.</p>
<p><strong>Mathematical Model:</strong> Statement for studying/predicting experiment results using probability distributions.</p>
<p><strong>Linear Additive Model (Eq. 1.1):</strong> Y<sub>i</sub> = μ + ε<sub>i</sub></p>
<ul>
<li>Y<sub>i</sub> = individual observation</li>
<li>μ (mu) = population mean</li>
<li>ε<sub>i</sub> (epsilon) = random error (chance variation, NOT human error)</li>
</ul>
<p><strong>Eq. 1.2:</strong> ε<sub>i</sub> = Y<sub>i</sub> − μ. Random errors assumed from population with <strong>zero mean</strong>. (Y<sub>i</sub> − μ) is called <strong>deviation</strong>.</p>`
      },
      {
        id: "1.1.2",
        title: "Notations",
        content: `
<p><strong>Sigma (Σ):</strong> Shorthand for sum.</p>
<p>Y<sub>1</sub> + Y<sub>2</sub> + Y<sub>3</sub> + Y<sub>4</sub> + Y<sub>5</sub> = Σ<sub>i=1</sub><sup>5</sup> Y<sub>i</sub></p>
<p><strong>Examples:</strong></p>
<ul>
<li>Σ 2<sup>Y</sup> where Y ∈ D = {2,3,4,7} → 2² + 2³ + 2⁴ + 2⁷</li>
<li>Σ P(Y) = P(2) + P(3) + P(4) + P(7)</li>
</ul>
<p><strong>Product (Π):</strong> Shorthand for multiplication.</p>
<p>Π<sub>i=1</sub><sup>n</sup> Y<sub>i</sub> = Y<sub>1</sub> × Y<sub>2</sub> × … × Y<sub>n</sub></p>
<p>If Y<sub>1</sub>=2, Y<sub>2</sub>=3, Y<sub>3</sub>=5 → Π = 2×3×5 = 30</p>
<p><strong>Factorial (n!):</strong> n! = n·(n−1)·(n−2)…(3)·(2)·(1)</p>
<p>4! = 24, 1! = 1, <strong>0! = 1</strong></p>`
      },
      {
        id: "1.2",
        title: "Importance of Statistics in Various Disciplines",
        content: `
<p>Statistics is applicable in almost all research fields because data collection involves variability. Researchers use it for analysis, interpretation, and communication.</p>
<p><strong>Examples of questions statistics answers:</strong></p>
<ol>
<li>How much better wheat yield with a new fertilizer?</li>
<li>Are company sales likely to increase next quarter?</li>
<li>What insecticide dose monitors insect population?</li>
<li>What is likely weather in coming season?</li>
</ol>
<ul>
<li><strong>Econometrics:</strong> Statistics in Economics.</li>
<li><strong>Biometry:</strong> Statistics in biological sciences.</li>
<li><strong>Psychometry:</strong> Statistics in psychology.</li>
</ul>
<p><strong>1.2.1 Social Sciences:</strong> Establish relationships between variables via hypotheses and statistical techniques. Econometric models used for forecasting.</p>
<p><strong>1.2.2 Plant Sciences:</strong> Efficient experiment planning. <em>Designs of Experiments</em> for new crop varieties. Optimum plot sizes for wheat, cotton, sugarcane.</p>
<p><strong>1.2.3 Physical Sciences:</strong> Linear and nonlinear regression for cause-effect relationships. Computer simulation of processes.</p>
<p><strong>1.2.4 Medical Sciences:</strong> Effectiveness of drugs, environmental factors, heritability. Planning investigations with limited resources.</p>`
      },
      {
        id: "1.3",
        title: "Variables",
        content: `
<p><strong>Variable:</strong> A characteristic that varies from individual to individual in a population.</p>
<p><strong>Examples:</strong> Plant height, number of plants per plot, eye color.</p>
<p><strong>Notation:</strong> Y = variable; Y<sub>i</sub> = i-th observation; Y<sub>1</sub>, Y<sub>2</sub>, …, Y<sub>n</sub> = n observations.</p>
<p><strong>Example:</strong> Heights of 5 wheat plants: 87, 90, 92, 89, 95 cm.</p>
<ul>
<li><strong>Fixed/Mathematical Variable:</strong> Value determined beforehand (fertilizer amount, insecticide dose).</li>
<li><strong>Random Variable:</strong> Value cannot be exactly determined beforehand (yield, response to insecticide).</li>
</ul>
<p><strong>1.3.1 Quantitative Variable:</strong> Capable of numerical value.</p>
<ul>
<li><strong>Continuous:</strong> All values within an interval (pressure, height, temperature).</li>
<li><strong>Discrete:</strong> Isolated points, usually positive integers (students in class, plants per plot, insects per unit area).</li>
</ul>
<p><strong>1.3.2 Qualitative/Categorical Variable:</strong> Not numerical; individuals allocated to mutually exclusive categories (sex, color, satisfaction level).</p>
<p><strong>Example 1.2:</strong> Soap brands (Lux, Rexona, Lux, Capry, Rexona) → <strong>Categorical variable</strong>.</p>
<p><strong>Example 1.3:</strong> Students per section: 41, 45, 47, 37, 35, 45, 42 → <strong>Quantitative, Discrete</strong>.</p>`
      },
      {
        id: "1.4",
        title: "Descriptive and Inferential Statistics",
        content: `
<p><strong>Descriptive Statistics:</strong> Procedures for:</p>
<ol>
<li>Organizing data from a sample</li>
<li>Summarizing (graphs, mean, proportion, variance)</li>
<li>Presenting summaries understandably</li>
</ol>
<p><strong>Inferential Statistics:</strong> Inferring population characteristics from sample characteristics. Strengthened by <strong>probability theory</strong>. Generalizations involve risk — statisticians make <em>probabilistic statements</em>, not absolute proofs.</p>
<p><strong>Statistical Problem:</strong> Making statements about a population from a sample, accounting for variability. Requires assumptions about data production (statistical model).</p>
<p><strong>Four main aspects:</strong></p>
<ol>
<li>Clear definition of population and objectives</li>
<li>Design of experiment or sampling procedure</li>
<li>Collection, organization, and analysis of data</li>
<li>Selection of suitable model and making population statements from sample</li>
</ol>`
      },
      {
        id: "1.5",
        title: "Sources of Data",
        content: `
<ul>
<li><strong>Primary Data:</strong> Raw data collected directly from source; no statistical treatment (sorting/tabulation).</li>
<li><strong>Secondary Data:</strong> Already collected by others; has undergone statistical treatment.</li>
</ul>
<p><strong>1.5.1 Sources of Primary Data:</strong></p>
<ol>
<li><strong>Personal Investigation:</strong> Accurate, reliable; only for small-scale projects.</li>
<li><strong>Through Investigators:</strong> Trained investigators with questionnaires. Accurate but costly.</li>
<li><strong>Through Questionnaire:</strong> Mailed; cheap but high non-response rate.</li>
<li><strong>Through Local Sources:</strong> Quick but rough estimates.</li>
<li><strong>Through Telephone:</strong> Quick and accurate.</li>
<li><strong>Through Internet:</strong> Modern IT contact method.</li>
</ol>
<p><em>Important:</em> Check primary data for inconsistent observations before statistical treatment.</p>
<p><strong>1.5.2 Sources of Secondary Data:</strong></p>
<ol>
<li>Government organizations (Bureau of Statistics, Crop Reporting, Census)</li>
<li>Semi-government (Municipal committees, District Councils, banks)</li>
<li>Teaching and research organizations</li>
<li>Research journals and newspapers</li>
<li>Internet</li>
</ol>`
      }
    ],
    mcqs: [
      { q: "Who first used the word 'statistics'?", options: ["Sir John Sinclair", "Gottfried Achenwall", "Baron", "Zimmermann"], answer: 1 },
      { q: "Statistics was originally defined as the science of:", options: ["Mathematics", "Statecraft", "Economics", "Biology"], answer: 1 },
      { q: "A single numerical fact is called:", options: ["Data", "Datum", "Statistic", "Parameter"], answer: 1 },
      { q: "The formal definition of Statistics is:", options: ["Collection of numbers", "Mathematical science of making decisions from data in uncertainty", "Study of graphs", "Science of counting"], answer: 1 },
      { q: "A subset of population is called:", options: ["Parameter", "Sample", "Ratio", "Constant"], answer: 1 },
      { q: "Quantity computed from population is:", options: ["Statistic", "Parameter", "Ratio", "Proportion"], answer: 1 },
      { q: "Quantity computed from sample is:", options: ["Parameter", "Statistic", "Constant", "Datum"], answer: 1 },
      { q: "Proportion of females 300/500 as percentage is:", options: ["30%", "50%", "60%", "70%"], answer: 2 },
      { q: "In Yᵢ = μ + εᵢ, μ represents:", options: ["Random error", "Population mean", "Individual observation", "Deviation"], answer: 1 },
      { q: "Sum of random errors is assumed to be:", options: ["One", "Zero", "Positive", "Negative"], answer: 1 },
      { q: "(Yᵢ − μ) is called:", options: ["Variance", "Deviation", "Proportion", "Ratio"], answer: 1 },
      { q: "0! equals:", options: ["0", "1", "undefined", "10"], answer: 1 },
      { q: "Σ notation represents:", options: ["Product", "Sum", "Factorial", "Ratio"], answer: 1 },
      { q: "Π notation represents:", options: ["Sum", "Product", "Division", "Subtraction"], answer: 1 },
      { q: "Statistics applied in Economics is:", options: ["Biometry", "Econometrics", "Psychometry", "Demography"], answer: 1 },
      { q: "Statistics in biological sciences is:", options: ["Econometrics", "Biometry", "Psychometry", "Geostatistics"], answer: 1 },
      { q: "A characteristic varying among individuals is:", options: ["Constant", "Variable", "Parameter", "Statistic"], answer: 1 },
      { q: "Number of students in a class is:", options: ["Continuous", "Discrete quantitative", "Categorical", "Constant"], answer: 1 },
      { q: "Height of students is:", options: ["Categorical", "Continuous quantitative", "Discrete", "Constant"], answer: 1 },
      { q: "Sex (male/female) is:", options: ["Quantitative", "Categorical/Qualitative", "Continuous", "Discrete"], answer: 1 },
      { q: "Yield from a plot is example of:", options: ["Fixed variable", "Random variable", "Constant", "Parameter"], answer: 1 },
      { q: "Descriptive statistics deals with:", options: ["Population inference", "Organizing and summarizing data", "Probability only", "Experiments only"], answer: 1 },
      { q: "Inferential statistics uses:", options: ["Only graphs", "Sample to infer about population", "Only means", "No probability"], answer: 1 },
      { q: "Primary data is:", options: ["Already tabulated", "First-hand collected raw data", "From journals", "From internet only"], answer: 1 },
      { q: "Questionnaire method disadvantage:", options: ["Too costly", "High non-response rate", "Not quick", "Inaccurate always"], answer: 1 },
      { q: "Local sources give:", options: ["Accurate data", "Quick but rough estimates", "No data", "Secondary data only"], answer: 1 },
      { q: "Y₍₁₎ represents:", options: ["Maximum", "Minimum order statistic", "Mean", "Median"], answer: 1 },
      { q: "Main difference between experiment and survey:", options: ["Cost", "Control over allocation vs selection", "Sample size", "Data type"], answer: 1 },
      { q: "4! equals:", options: ["12", "16", "24", "32"], answer: 2 },
      { q: "2×3×5 using product notation equals:", options: ["10", "30", "15", "60"], answer: 1 }
    ],
    shorts: [
      { q: "Define Statistics and give its formal definition.", a: "Statistics is the mathematical science of making decisions and drawing conclusions from data in situations of uncertainty. It involves designing experiments, collection, organization, summarization, analysis and interpretation of numerical data." },
      { q: "Define Population and Sample with example.", a: "Population is the total group to which results are generalized (all college students). Sample is a representative subset (500 surveyed students)." },
      { q: "Define Parameter and Statistic.", a: "Parameter is a quantity computed from the entire population (fixed, usually unknown). Statistic is a quantity computed from a sample (varies between samples)." },
      { q: "Distinguish between Ratio and Proportion.", a: "Ratio is fraction A/B of any two quantities. Proportion is ratio of part to total; multiplied by 100 gives percentage." },
      { q: "What is the Linear Additive Model? Define its terms.", a: "Yᵢ = μ + εᵢ. Yᵢ = observation, μ = population mean, εᵢ = random error (chance variation, not human error)." },
      { q: "Define Sigma, Product and Factorial notation.", a: "Σ = sum, Π = product, n! = n×(n−1)×…×1. Note: 0! = 1." },
      { q: "Define Econometrics, Biometry and Psychometry.", a: "Econometrics = statistics in economics. Biometry = statistics in biological sciences. Psychometry = statistics in psychology." },
      { q: "Distinguish quantitative and qualitative variables.", a: "Quantitative takes numerical values (continuous or discrete). Qualitative/categorical allocates individuals to categories (sex, color)." },
      { q: "Distinguish continuous and discrete variables.", a: "Continuous takes all values in an interval. Discrete takes isolated points, usually counting integers." },
      { q: "Define Descriptive and Inferential Statistics.", a: "Descriptive: organize, summarize, present sample data. Inferential: infer population characteristics from sample using probability." },
      { q: "What are the four main aspects of a Statistical Problem?", a: "(1) Population definition and objectives, (2) Experiment/sampling design, (3) Data collection and analysis, (4) Model selection and population statements." },
      { q: "Distinguish primary and secondary data with sources.", a: "Primary: first-hand raw data (personal investigation, investigators, questionnaire, telephone, internet). Secondary: already collected and treated (government, semi-government, research orgs, journals, internet)." },
      { q: "Define Experiment and Sample Survey.", a: "Experiment: controls treatment allocation. Survey: controls unit selection from a frame. No treatments in surveys." },
      { q: "What is sampling variability?", a: "Different samples from the same population may give different results because a sample is only a part of the population." },
      { q: "Define order statistics.", a: "Data arranged in order Y₍₁₎, Y₍₂₎,…,Y₍ₙ₎. Y₍₁₎ = minimum, Y₍ₙ₎ = maximum." },
      { q: "Fill in: Purpose of sample is to draw inference about ___?", a: "Population." },
      { q: "Fill in: Proportion is always ___ or equal to one.", a: "Less than or equal to one (between 0 and 1)." },
      { q: "Fill in: Sum of random errors equals ___?", a: "Zero." },
      { q: "Fill in: First hand data is called ___?", a: "Primary data." },
      { q: "True or False: Parameter is computed from sample.", a: "False. Parameter is from population; statistic is from sample." }
    ]
  },
  {
    id: 2,
    title: "Representation of Data",
    sections: [
      {
        id: "2.1",
        title: "Introduction",
        content: `
<p>Scientific experiments collect data (batches of numbers = sample). To extract information, data must be <strong>organized and summarized</strong> using graphs or summary numbers (centre and spread).</p>`
      },
      {
        id: "2.2",
        title: "Classification",
        content: `
<p><strong>Classification:</strong> Arranging observations into classes/categories by common characteristics.</p>
<ul>
<li><strong>One-way classification:</strong> One characteristic.</li>
<li><strong>Two-way classification:</strong> Two characteristics.</li>
<li><strong>Three-way classification:</strong> Three characteristics.</li>
</ul>`
      },
      {
        id: "2.3",
        title: "Tabulation",
        content: `
<p><strong>Tabulation:</strong> Making tables; arranging data into rows and columns. Can be simple, double, triple, or complex.</p>
<p><strong>Parts of a Table:</strong></p>
<ol>
<li><strong>Title:</strong> Brief, self-explanatory heading.</li>
<li><strong>Column Captions (Box-head):</strong> Headings for columns.</li>
<li><strong>Row Captions (Stub):</strong> Headings for rows.</li>
<li><strong>Body:</strong> Data entries in cells.</li>
<li><strong>Source Note:</strong> Data source at end.</li>
<li><strong>Spacing and Ruling:</strong> Lines for separation; use ... or --- for no entry (not zero).</li>
<li><strong>Prefatory Notes and Footnotes:</strong> Explanatory notes (footnotes marked with *).</li>
</ol>`
      },
      {
        id: "2.4",
        title: "Frequency Distribution",
        content: `
<p><strong>Frequency Distribution:</strong> Compact table showing categories and their frequencies.</p>
<ul>
<li><strong>Frequency (f):</strong> Number of values in a category.</li>
<li><strong>Relative Frequency (r.f):</strong> Observed frequency ÷ total frequency. Sum = 1.</li>
</ul>
<p><strong>Steps for Continuous Data:</strong></p>
<ol>
<li><strong>Range</strong> = Maximum − Minimum</li>
<li><strong>Number of classes (c):</strong> c = 1 + 3.3 log(n) or c ≈ √n</li>
<li><strong>Class width (h):</strong> h = Range ÷ number of classes</li>
<li><strong>Class Limits:</strong> Endpoints (both included).</li>
<li><strong>Class Boundaries:</strong> Converted for continuity (one more decimal place).</li>
<li><strong>Class Midpoint (Yᵢ):</strong> Average of boundaries.</li>
<li><strong>Tally marks</strong> for counting.</li>
</ol>
<p><strong>Example 2.1:</strong> 30 student heights. Range=25, c≈6, h≈5. Classes: 86-90, 91-95, …, 111-115. Boundaries: 85.5-90.5, etc.</p>
<p><strong>Discrete Data:</strong> List possible values, tally count, find f and r.f.</p>
<p><strong>Example 2.2:</strong> Rotten potatoes (20 samples). Data: 1,2,4,3,0,1,2,3,1,1,0,2,1,0,2,3,0,0,1,3</p>
<p><strong>Categorical Data:</strong> List categories, tally, find frequencies.</p>
<p><strong>Open-end classes:</strong> First or last class has no fixed limit (e.g., "Below 5", "75 and above").</p>`
      },
      {
        id: "2.5",
        title: "Cumulative Frequency Distribution",
        content: `
<p><strong>Cumulative Frequency (c.f):</strong> Sum of frequencies of all preceding classes plus current class. Shows values ≤ upper class limit.</p>
<p><strong>Cumulative Relative Frequency (c.r.f):</strong> c.f ÷ total, or sum of preceding r.f values.</p>
<p><strong>Percentage Cumulative Frequency:</strong> c.r.f × 100.</p>
<p><strong>Example 2.4:</strong> Hours worked (265 people): x=6,7,8,9,10,11,12,13; f=24,66,80,48,28,14,4,1. r.f sums to 1.00.</p>
<p><strong>Example 2.5:</strong> c.f values: 24, 90, 170, 218, 246, 260, 264, 265.</p>
<p><strong>For discrete data (Example 2.2):</strong> c.f: 5, 11, 15, 19, 20.</p>`
      },
      {
        id: "2.6",
        title: "Graphic Representation of Data",
        content: `
<p>Graphs should be examined before formal analysis.</p>
<p><strong>Uses of graphs:</strong> Check assumptions, subjective impression, suggest analysis type, visual representation, detect outliers.</p>
<p><strong>Outliers:</strong> Values highly inconsistent with main data (copying errors or genuinely different).</p>
<p><strong>Important points:</strong> Label axes, uniform units, keep simple, clear title, identical scales for comparison, don't join dots in scatter plots.</p>
<p><strong>Data analysis approach:</strong> (1) Exploratory data analysis with diagrams, (2) Formal analysis, (3) Compare results.</p>`
      },
      {
        id: "2.6.1",
        title: "Simple Bar Diagram",
        content: `
<p>Used for discrete/categorical data. Variable values on x-axis, bar height = frequency on y-axis. Gaps between bars emphasize discrete nature.</p>
<p><strong>Example:</strong> Rotten potatoes (0→5, 1→6, 2→4, 3→4, 4→1).</p>`
      },
      {
        id: "2.6.2",
        title: "Multiple Bar Diagram",
        content: `
<p>Extension of simple bar diagram for two or more related data sets. Groups of bars for comparison.</p>
<p><strong>Example 2.6:</strong> Wheat production (thousands kg) in Punjab localities 1987-1989.</p>
<table class="data-table"><tr><th>Year</th><th>1987</th><th>1988</th><th>1989</th></tr>
<tr><td>Locality I</td><td>500</td><td>600</td><td>200</td></tr>
<tr><td>Locality II</td><td>600</td><td>700</td><td>400</td></tr>
<tr><td>Locality III</td><td>800</td><td>700</td><td>500</td></tr></table>`
      },
      {
        id: "2.6.3",
        title: "Sub-divided Bar Diagram",
        content: `
<p>Each bar (total) divided into segments (components). E.g., total population divided into male/female.</p>
<p><strong>Example 2.7:</strong> Blood groups A(500), B(300), O(400). Females: 200, 100, 200 respectively.</p>`
      },
      {
        id: "2.6.4",
        title: "Pie Diagram",
        content: `
<p>Circle divided into sectors. <strong>Angle Q = (Component/Total) × 360°</strong></p>
<p><strong>Example 2.8:</strong> Fertilizer 200 thousand kg: Wheat 75°→135°, Sugarcane 80→144°, Maize 30→54°, Lentils 15→27°. Total = 360°.</p>`
      },
      {
        id: "2.6.5",
        title: "Histogram",
        content: `
<p>Graphic representation of grouped data distribution.</p>
<ul>
<li><strong>X-axis:</strong> Class boundaries</li>
<li><strong>Y-axis:</strong> Frequencies</li>
</ul>
<p><strong>Equal class width:</strong> Rectangle height ∝ frequency.</p>
<p><strong>Area of rectangle</strong> = width of class × frequency of class.</p>
<p><strong>Figure 2.5 (Student heights):</strong> Class width = 5. Total area = 5(6)+5(4)+5(10)+5(6)+5(3)+5(1) = <strong>150</strong>.</p>
<p><strong>Unequal class width:</strong> Rectangle <strong>area</strong> ∝ frequency. Height (adjusted frequency) = frequency ÷ class width.</p>
<p>Unequal intervals used when: (1) highly skewed distributions, (2) grouping similar cases.</p>
<p><strong>Example 2.9:</strong> Ages of 51 members — unequal class widths.</p>
<table class="data-table"><tr><th>Classes</th><th>f</th><th>Width</th><th>Adjusted Height (f/width)</th></tr>
<tr><td>2–4</td><td>5</td><td>2</td><td>2.5</td></tr>
<tr><td>4–8</td><td>10</td><td>4</td><td>2.5</td></tr>
<tr><td>8–12</td><td>12</td><td>4</td><td>3.0</td></tr>
<tr><td>12–16</td><td>14</td><td>4</td><td>3.5</td></tr>
<tr><td>16–22</td><td>6</td><td>6</td><td>1.0</td></tr>
<tr><td>22–30</td><td>4</td><td>8</td><td>0.5</td></tr></table>
<p><strong>Histogram for discrete data:</strong> Mark values on x-axis, frequencies on y-axis. Draw rectangle centered on each value with equal width (0.5 units each side). <strong>Example 2.2:</strong> Rotten potatoes 0–4 (Figure 2.7).</p>
<p><strong>Advantages of histograms:</strong> (1) gives range, (2) gives location, (3) clue about skewness, (4) out-of-control situation information.</p>
<p>Ungrouped data must be grouped first.</p>`
      },
      {
        id: "2.6.6",
        title: "Frequency Polygon and Frequency Curve",
        content: `
<p><strong>Frequency Polygon:</strong> Closed geometric figure displaying frequency distribution.</p>
<p><strong>Steps:</strong></p>
<ol>
<li>Calculate mid-values of class boundaries</li>
<li>Mark mid-values on x-axis</li>
<li>Mark frequencies on y-axis</li>
<li>Plot frequencies, join with straight lines, extend ends to x-axis to close figure</li>
</ol>
<p>Can also be obtained by joining upper midpoints of histogram rectangles.</p>
<p><strong>Frequency Curve:</strong> Smoothed frequency polygon — shows symmetry or skewness.</p>
<p><strong>Cumulative Frequency Polygon (Ogive):</strong> Increasing function. Starts at lower boundary of first class (height 0), ends at upper boundary of last class (height = total frequency).</p>
<p><strong>Figure 2.8:</strong> Frequency polygon — points at midpoints (88,6), (93,4), (98,10), (103,6), (108,3), (113,1). Extended to 83 and 118 on x-axis.</p>
<p><strong>Figure 2.9:</strong> Cumulative frequency polygon using upper class boundaries and c.r.f. Used to locate <strong>quartiles and percentiles</strong>. c.r.f = 0.25 → 25th percentile ≈ <strong>92.37</strong> (first quartile Q1).</p>
<p><strong>Discrete cumulative frequency polygon (Figure 2.10):</strong> Step/staircase function. At each value, vertical jump = frequency, then horizontal to next value. Can use c.f, c.r.f, or percentage c.f on y-axis.</p>`
      },
      {
        id: "2.6.7",
        title: "Scatter Plots",
        content: `
<p><strong>Bivariate data:</strong> Two variables measured on each individual → n pairs (x<sub>i</sub>, y<sub>i</sub>).</p>
<p><strong>Scatter Plot:</strong> One variable on x-axis, other on y-axis. Each pair plotted as point (× or dot). Best way to study bivariate problems.</p>
<p><strong>i) Paired measurements on same variable:</strong> Units deliberately paired (e.g., twins). Results within pair more similar than between pairs.</p>
<p><strong>Example 2.10:</strong> Milk yield — morning vs evening.</p>
<table class="data-table"><tr><th>Morning</th><td>4.5, 6.0, 5.5, 3.5, 4.5, 6.5, 7.0, 5.0, 4.5, 6.5</td></tr>
<tr><th>Evening</th><td>5.5, 6.5, 6.0, 5.5, 7.0, 5.5, 8.0, 6.0, 8.5, 7.0</td></tr></table>
<p><strong>Line of equality:</strong> 45° line where morning = evening. Most points above line → more milk in evening than morning.</p>
<p><strong>ii) Two related measurements:</strong> Different but related variables (e.g., soil nitrogen and yield).</p>
<p><strong>Example 2.11:</strong> 7 locations — soil nitrogen and yield (kg).</p>
<table class="data-table"><tr><th>Location</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td>Soil nitrogen</td><td>8.5</td><td>7.0</td><td>6.5</td><td>6.0</td><td>7.0</td><td>8.0</td><td>7.5</td></tr>
<tr><td>Yield (kg)</td><td>9.0</td><td>7.5</td><td>6.0</td><td>4.5</td><td>6.0</td><td>7.0</td><td>6.0</td></tr></table>
<p>Scatter plot shows: as soil nitrogen increases, yield also increases (positive relationship).</p>`
      },
      {
        id: "2.7",
        title: "Bivariate Frequency Distribution",
        content: `
<p>Frequency distribution considering <strong>two variables at a time</strong>. Pairs (x<sub>i</sub>, y<sub>i</sub>) allocated at intersection of classes for both variables.</p>
<p><strong>Example 2.12:</strong> 25 students — height (feet) and weight (kg).</p>
<p><strong>Height:</strong> Range 4.3–5.9. Interval 0.5, 4 classes. Limits: 4.0–4.4, 4.5–4.9, 5.0–5.4, 5.5–5.9. Boundaries: 3.95–4.45, 4.45–4.95, 4.95–5.45, 5.45–5.95.</p>
<p><strong>Weight:</strong> Range 46–69. Interval 5, 5 classes. Limits: 44–49, 50–54, 55–59, 60–64, 65–69. Boundaries: 44.5–49.5, 49.5–54.5, 54.5–59.5, 59.5–64.5, 64.5–69.5.</p>
<p><strong>Table 2.8 — Bivariate frequency table (Weight × Height):</strong></p>
<table class="data-table"><tr><th>Weight\Height</th><th>3.95–4.45</th><th>4.45–4.95</th><th>4.95–5.45</th><th>5.45–5.95</th></tr>
<tr><td>44.5–49.5</td><td>1</td><td>2</td><td>0</td><td>0</td></tr>
<tr><td>49.5–54.5</td><td>0</td><td>3</td><td>0</td><td>0</td></tr>
<tr><td>54.5–59.5</td><td>0</td><td>2</td><td>5</td><td>0</td></tr>
<tr><td>59.5–64.5</td><td>0</td><td>0</td><td>3</td><td>2</td></tr>
<tr><td>64.5–69.5</td><td>0</td><td>0</td><td>2</td><td>5</td></tr></table>
<p>Each cell shows number of individuals with that weight-height combination. E.g., 5 individuals with weight 64.5–69.5 kg and height 5.45–5.95 feet.</p>`
      }
    ],
    mcqs: [
      { q: "Classification by one characteristic is:", options: ["Two-way", "One-way classification", "Three-way", "Tabulation"], answer: 1 },
      { q: "Process of making tables is:", options: ["Classification", "Tabulation", "Frequency", "Histogram"], answer: 1 },
      { q: "Frequency (f) is:", options: ["Total observations", "Number of values in a category", "Class width", "Range"], answer: 1 },
      { q: "Relative frequency equals:", options: ["f × total", "f ÷ total", "total ÷ f", "f + total"], answer: 1 },
      { q: "Sum of relative frequencies equals:", options: ["0", "1 (approximately)", "100", "n"], answer: 1 },
      { q: "Range formula is:", options: ["Max + Min", "Max − Min", "Min − Max", "n − 1"], answer: 1 },
      { q: "Number of classes formula (Sturges):", options: ["1 + 3.3 log(n)", "n/2", "log n", "√n only"], answer: 0 },
      { q: "Class width equals:", options: ["Range × classes", "Range ÷ classes", "Total ÷ f", "Max − Min only"], answer: 1 },
      { q: "Class boundaries differ from limits to ensure:", options: ["Larger classes", "Continuity", "Smaller range", "Open classes"], answer: 1 },
      { q: "Cumulative frequency shows values:", options: ["Greater than limit", "Less than or equal to upper limit", "Equal to mean", "Only maximum"], answer: 1 },
      { q: "c.r.f is obtained by:", options: ["f × total", "c.f ÷ total", "total ÷ c.f", "f − total"], answer: 1 },
      { q: "Open-end class example:", options: ["86-90", "Below 5", "90.5-95.5", "Midpoint 88"], answer: 1 },
      { q: "Simple bar diagram is for:", options: ["Continuous only", "Discrete or categorical data", "Open classes only", "Secondary data"], answer: 1 },
      { q: "Multiple bar diagram compares:", options: ["One variable only", "Two or more related data sets", "Only percentages", "Only cumulative data"], answer: 1 },
      { q: "Sub-divided bar diagram shows:", options: ["Only totals", "Components of each total", "Only frequencies", "Only ranges"], answer: 1 },
      { q: "Pie chart angle formula:", options: ["(Part/Total)×100", "(Part/Total)×360°", "(Total/Part)×360°", "Part×Total"], answer: 1 },
      { q: "Sum of pie chart angles equals:", options: ["100°", "180°", "360°", "270°"], answer: 2 },
      { q: "In histogram, x-axis shows:", options: ["Frequencies", "Class boundaries", "Percentages", "Categories only"], answer: 1 },
      { q: "For unequal class widths, histogram uses:", options: ["Height only", "Area proportional to frequency", "Width only", "Midpoints only"], answer: 1 },
      { q: "Outliers are:", options: ["Average values", "Highly inconsistent values", "Class midpoints", "Tally marks"], answer: 1 },
      { q: "Exploratory data analysis is step:", options: ["Third", "First in analysis approach", "Last", "Optional only"], answer: 1 },
      { q: "For rotten potatoes, frequency of 0 is:", options: ["6", "5", "4", "1"], answer: 1 },
      { q: "Wheat fertilizer angle in pie chart (75/200):", options: ["75°", "135°", "144°", "54°"], answer: 1 },
      { q: "Box-head contains:", options: ["Row captions", "Column captions", "Footnotes only", "Source note"], answer: 1 },
      { q: "Stub contains:", options: ["Column captions", "Row captions", "Title", "Body only"], answer: 1 },
      { q: "Tally marks are used for:", options: ["Drawing graphs", "Counting observations", "Finding range", "Calculating mean"], answer: 1 },
      { q: "Percentage c.f equals:", options: ["c.f × 100", "c.r.f × 100", "r.f × 10", "f × 100"], answer: 1 },
      { q: "Histogram requires data to be:", options: ["Ungrouped always", "Grouped", "Categorical only", "Secondary only"], answer: 1 },
      { q: "Gaps in bar chart emphasize:", options: ["Continuity", "Discrete nature of variable", "Cumulative frequency", "Equal width"], answer: 1 },
      { q: "In Example 2.4, total frequency is:", options: ["200", "265", "300", "100"], answer: 1 },
      { q: "Area of histogram rectangle equals:", options: ["Frequency only", "Width × frequency", "Width only", "Midpoint × frequency"], answer: 1 },
      { q: "For unequal class intervals, histogram height is:", options: ["Equal to frequency", "Frequency ÷ class width", "Class width ÷ frequency", "Total frequency"], answer: 1 },
      { q: "Adjusted frequency for class 2–4 with f=5, width=2 is:", options: ["2.5", "5", "10", "0.4"], answer: 0 },
      { q: "Histogram for discrete data: rectangles centered with width:", options: ["1 unit total", "0.5 units each side", "Class boundaries only", "No width"], answer: 1 },
      { q: "A histogram gives information about:", options: ["Only mean", "Range, location, skewness", "Only median", "Only mode"], answer: 1 },
      { q: "Frequency polygon is a:", options: ["Open figure", "Closed geometric figure", "Circle", "Bar chart"], answer: 1 },
      { q: "Smoothed frequency polygon is called:", options: ["Histogram", "Frequency curve", "Ogive", "Pie chart"], answer: 1 },
      { q: "Cumulative frequency polygon is also called:", options: ["Histogram", "Ogive", "Bar diagram", "Scatter plot"], answer: 1 },
      { q: "Ogive is used to locate:", options: ["Mean only", "Quartiles and percentiles", "Range only", "Mode only"], answer: 1 },
      { q: "c.r.f of 0.25 represents:", options: ["Median", "First quartile (25th percentile)", "Third quartile", "Maximum"], answer: 1 },
      { q: "Discrete cumulative frequency polygon has:", options: ["Smooth curve", "Step/staircase shape", "Circular shape", "No pattern"], answer: 1 },
      { q: "In scatter plot for bivariate data, each pair is:", options: ["Joined by line", "Plotted as a point", "Ignored", "Averaged"], answer: 1 },
      { q: "Line of equality in scatter plot is at:", options: ["90°", "45°", "0°", "180°"], answer: 1 },
      { q: "Points above line of equality mean:", options: ["x > y", "y > x", "x = y", "No relationship"], answer: 1 },
      { q: "Example 2.11 shows relationship between:", options: ["Morning and evening milk", "Soil nitrogen and yield", "Height and weight only", "Age and frequency"], answer: 1 },
      { q: "Bivariate frequency distribution considers:", options: ["One variable", "Two variables at a time", "Three variables", "No variables"], answer: 1 },
      { q: "In bivariate table, cell value represents:", options: ["Single variable frequency", "Joint frequency of two variables", "Total only", "Relative frequency only"], answer: 1 },
      { q: "Total area under equal-width histogram (Example 2.5) is:", options: ["30", "150", "100", "25"], answer: 1 },
      { q: "Frequency polygon ends are extended to:", options: ["Y-axis", "X-axis to close figure", "Origin only", "Maximum frequency"], answer: 1 }
    ],
    shorts: [
      { q: "Define classification and its types.", a: "Classification arranges observations into categories. Types: one-way (one characteristic), two-way (two), three-way (three)." },
      { q: "What is tabulation? List main parts of a table.", a: "Tabulation is arranging data in rows and columns. Parts: Title, Box-head (column captions), Stub (row captions), Body, Source note, Spacing/ruling, Footnotes." },
      { q: "Define frequency and relative frequency.", a: "Frequency (f) = number of values in a category. Relative frequency = f ÷ total frequency. Sum of r.f = 1." },
      { q: "Explain steps to construct frequency distribution for continuous data.", a: "Find range, decide classes (c=1+3.3log n), find class width (h=range/c), set limits and boundaries, find midpoints, tally observations." },
      { q: "Distinguish class limits and class boundaries.", a: "Class limits are endpoints of intervals. Boundaries are adjusted (one more decimal) for continuity so no observation falls exactly on boundary." },
      { q: "What are open-end classes?", a: "Classes where lower limit of first or upper limit of last class is not fixed (e.g., Below 5, 75 and above)." },
      { q: "Define cumulative frequency and c.r.f.", a: "c.f = sum of frequencies up to that class. c.r.f = c.f ÷ total or sum of r.f values. Percentage c.f = c.r.f × 100." },
      { q: "Why use relative cumulative frequencies for comparison?", a: "Raw numbers distort comparison when sample sizes differ; relative values standardize comparison." },
      { q: "List five uses of graphs in statistics.", a: "Check assumptions, subjective impression, suggest analysis, visual representation, detect outliers/variability." },
      { q: "How to construct a simple bar diagram?", a: "Plot variable values/categories on x-axis, draw bars with heights equal to frequencies on y-axis." },
      { q: "What is a multiple bar diagram?", a: "Extension of simple bar diagram showing two or more related data sets as grouped bars for comparison." },
      { q: "What is a sub-divided bar diagram?", a: "Bar representing total divided into segments showing component parts (e.g., male/female in each category)." },
      { q: "Write formula for pie chart sector angle.", a: "Q = (Component part / Total) × 360°" },
      { q: "How to draw histogram for equal class intervals?", a: "Mark class boundaries on x-axis, frequencies on y-axis, draw rectangles with heights proportional to frequencies." },
      { q: "How does histogram differ for unequal class widths?", a: "Area (not height) is proportional to frequency. Height = frequency ÷ class width." },
      { q: "Define outliers.", a: "Data values highly inconsistent with main body of data, from errors or genuinely different values." },
      { q: "What is exploratory data analysis?", a: "Initial step: construct diagrams and summaries to form impression before formal analysis." },
      { q: "Find range if max=112 and min=87.", a: "Range = 112 − 87 = 25." },
      { q: "Find r.f if f=6 and total=30.", a: "r.f = 6/30 = 0.200." },
      { q: "Calculate pie angle for 80/200.", a: "(80/200) × 360° = 144°." },
      { q: "How is area of a histogram rectangle calculated?", a: "Area = width of class × frequency of class." },
      { q: "When are unequal class intervals used in histograms?", a: "In highly skewed distributions or when grouping similar cases." },
      { q: "What is adjusted frequency? Give Example 2.9 value for class 12–16.", a: "Adjusted frequency = frequency ÷ class width. For 12–16: 14/4 = 3.5." },
      { q: "List four advantages of a histogram.", a: "(1) Gives range, (2) gives location, (3) clue about skewness, (4) out-of-control situation information." },
      { q: "How to construct a frequency polygon?", a: "Find mid-values of class boundaries, plot on x-axis with frequencies on y-axis, join points with straight lines, extend ends to x-axis." },
      { q: "What is an ogive? What is it used for?", a: "Cumulative frequency polygon — increasing function used to locate quartiles and percentiles." },
      { q: "What does c.r.f = 0.25 indicate in Figure 2.9?", a: "25th percentile (first quartile Q1) ≈ 92.37 — 25% of values are below this." },
      { q: "How to draw cumulative frequency polygon for discrete data?", a: "Step function: at each value, vertical jump equal to frequency, then horizontal to next value. Y-axis can show c.f, c.r.f, or percentage." },
      { q: "Define bivariate data and scatter plot.", a: "Bivariate data: two variables per individual as pairs (xᵢ,yᵢ). Scatter plot: one variable on each axis, each pair as a point." },
      { q: "What is line of equality? Interpret Example 2.10.", a: "45° line where x=y. In milk yield example, most points above line → more milk in evening than morning." },
      { q: "Explain Example 2.11 scatter plot conclusion.", a: "Soil nitrogen on x-axis, yield on y-axis. As nitrogen increases, yield increases — positive relationship." },
      { q: "Define bivariate frequency distribution.", a: "Frequency table for two variables simultaneously; pairs allocated to intersection of row and column classes." },
      { q: "How to construct bivariate frequency table (Example 2.12)?", a: "Set class limits/boundaries for both variables, assign each (x,y) pair to appropriate cell using tally marks, convert to frequencies." }
    ]
  }
];

if (typeof module !== 'undefined') module.exports = CHAPTERS;
