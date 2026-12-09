window.CH={
title:'Statistics',
intro:'Find the mean, median and mode of grouped data: three different ways of describing the "middle" of a set of numbers.',
lab:{nav:'Data lab',title:'Data lab: watch mean, median and mode move',text:'Change the frequencies of the five classes with the sliders. The histogram updates and you can see the <span class="a">mean</span>, <span class="o">median</span> and <span class="g">mode</span> move. Notice which one the tallest bar pulls the most.'},
notes:[
 {h:'1. Mean of grouped data',b:'<p>Use the <b>class mark</b> xᵢ (mid-point) to stand for every value in a class.</p><div class="key"><b>Direct:</b> x̄ = Σfᵢxᵢ / Σfᵢ<br><b>Assumed mean:</b> x̄ = a + Σfᵢdᵢ / Σfᵢ, where dᵢ = xᵢ − a<br><b>Step-deviation:</b> x̄ = a + h × Σfᵢuᵢ / Σfᵢ, where uᵢ = (xᵢ − a)/h</div><p class="note">All three give the same answer. Step-deviation is fastest when the numbers are big and classes have equal width.</p>'},
 {h:'2. Mode of grouped data',b:'<p>The <b>modal class</b> is the class with the highest frequency.</p><div class="key">Mode = l + <span class="fr"><b>f₁ − f₀</b><i>2f₁ − f₀ − f₂</i></span> × h</div><p>l = lower limit of the modal class, h = class size, f₁ = its frequency, f₀ = frequency of the class before, f₂ = frequency of the class after.</p>'},
 {h:'3. Median of grouped data',b:'<p>Make a <b>cumulative frequency (cf)</b> column. Find n/2. The <b>median class</b> is the first class whose cf is at least n/2.</p><div class="key">Median = l + <span class="fr"><b>n/2 − cf</b><i>f</i></span> × h</div><p>cf here is the cumulative frequency of the class <b>before</b> the median class; f is the frequency of the median class.</p>'},
 {h:'4. Which one to use?',b:'<ul><li><b>Mean</b>: uses every value; good for averages (marks, wages).</li><li><b>Median</b>: the middle value; best when there are a few extreme values.</li><li><b>Mode</b>: the most common value; best for "most popular" questions (shoe size, most common age).</li></ul><p class="note">Classes must be continuous for median and mode. If they are like 118–126, 127–135, make them 117.5–126.5, 126.5–135.5, …</p>'}],
tricks:[
 {h:'Mode: "one zero two"',b:'<p>In the mode formula the frequencies appear as f<b>₁</b> − f<b>₀</b> on top and 2f<b>₁</b> − f<b>₀</b> − f<b>₂</b> below. The modal class is ₁, the one before is ₀, the one after is ₂.</p>'},
 {h:'Median: "half, find, fill"',b:'<p><b>Half</b>: compute n/2. <b>Find</b>: the first cf ≥ n/2 gives the median class. <b>Fill</b>: put l, cf (before), f, h into the formula.</p>'},
 {h:'Pick a from the middle',b:'<p>For step-deviation, choose a as the class mark in the middle (or the one with the highest frequency). Then the uᵢ values become small numbers like −2, −1, 0, 1, 2.</p>'}],
solve:[
 {t:'Mean',q:'Find the mean: 0–10: 5, 10–20: 8, 20–30: 15, 30–40: 16, 40–50: 6',s:[
  ['Class marks: 5, 15, 25, 35, 45. Take a = 25, h = 10: uᵢ = −2, −1, 0, 1, 2',''],
  ['fᵢuᵢ = −10, −8, 0, 16, 12. Σfᵢuᵢ = 10, Σfᵢ = 50',''],
  ['x̄ = 25 + 10 × 10/50 = 25 + 2 = 27','']],a:'Mean = 27'},
 {t:'Mode',q:'Find the mode of the same data: 0–10: 5, 10–20: 8, 20–30: 15, 30–40: 16, 40–50: 6',s:[
  ['Highest frequency 16: modal class 30–40',''],
  ['l = 30, h = 10, f₁ = 16, f₀ = 15, f₂ = 6',''],
  ['Mode = 30 + (16 − 15)/(32 − 15 − 6) × 10 = 30 + 10/11 ≈ 30.91','']],a:'Mode ≈ 30.91'},
 {t:'Median',q:'Find the median of the same data: 0–10: 5, 10–20: 8, 20–30: 15, 30–40: 16, 40–50: 6',s:[
  ['cf: 5, 13, 28, 44, 50. n/2 = 25',''],
  ['First cf ≥ 25 is 28: median class 20–30. l = 20, cf = 13, f = 15, h = 10',''],
  ['Median = 20 + (25 − 13)/15 × 10 = 20 + 8 = 28','']],a:'Median = 28'}],
ex:{
"13.1": [
{
"n": "Q1",
"q": "Find the mean number of plants per house (20 houses).\nPlants (houses):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">0 – 2</td><td style=\"white-space:nowrap\">2 – 4</td><td style=\"white-space:nowrap\">4 – 6</td><td style=\"white-space:nowrap\">6 – 8</td><td style=\"white-space:nowrap\">8 – 10</td><td style=\"white-space:nowrap\">10 – 12</td><td style=\"white-space:nowrap\">12 – 14</td></tr><tr><th>f</th><td>1</td><td>2</td><td>1</td><td>5</td><td>6</td><td>2</td><td>3</td></tr></tbody></table></div>\nWhich method did you use and why?",
"s": [
[
"Find the class marks xᵢ (mid-points) and fᵢxᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>fᵢxᵢ</th></tr></thead><tbody><tr><td>0 – 2</td><td>1</td><td>1</td><td>1</td></tr><tr><td>2 – 4</td><td>2</td><td>3</td><td>6</td></tr><tr><td>4 – 6</td><td>1</td><td>5</td><td>5</td></tr><tr><td>6 – 8</td><td>5</td><td>7</td><td>35</td></tr><tr><td>8 – 10</td><td>6</td><td>9</td><td>54</td></tr><tr><td>10 – 12</td><td>2</td><td>11</td><td>22</td></tr><tr><td>12 – 14</td><td>3</td><td>13</td><td>39</td></tr><tr><td><b>Total</b></td><td><b>20</b></td><td><b></b></td><td><b>162</b></td></tr></tbody></table></div>",
"Class mark = (lower limit + upper limit) ÷ 2."
],
[
"Mean = Σfᵢxᵢ / Σfᵢ = 162 / 20 = 8.1",
"Direct method."
],
[
"We used the direct method because the class marks and frequencies are small numbers.",
""
]
],
"a": "Mean = 8.1 plants; direct method"
},
{
"n": "Q2",
"q": "Find the mean daily wages of 50 workers.\nWages ₹ (workers):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">500 – 520</td><td style=\"white-space:nowrap\">520 – 540</td><td style=\"white-space:nowrap\">540 – 560</td><td style=\"white-space:nowrap\">560 – 580</td><td style=\"white-space:nowrap\">580 – 600</td></tr><tr><th>f</th><td>12</td><td>14</td><td>8</td><td>6</td><td>10</td></tr></tbody></table></div>",
"s": [
[
"Take the assumed mean a = 550 and class size h = 20. Find uᵢ = (xᵢ − a)/h and fᵢuᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>uᵢ</th><th>fᵢuᵢ</th></tr></thead><tbody><tr><td>500 – 520</td><td>12</td><td>510</td><td>−2</td><td>−24</td></tr><tr><td>520 – 540</td><td>14</td><td>530</td><td>−1</td><td>−14</td></tr><tr><td>540 – 560</td><td>8</td><td>550</td><td>0</td><td>0</td></tr><tr><td>560 – 580</td><td>6</td><td>570</td><td>1</td><td>6</td></tr><tr><td>580 – 600</td><td>10</td><td>590</td><td>2</td><td>20</td></tr><tr><td><b>Total</b></td><td><b>50</b></td><td><b></b></td><td><b></b></td><td><b>−12</b></td></tr></tbody></table></div>",
"Step-deviation keeps the numbers small: pick a middle class mark as a."
],
[
"Mean = a + h × Σfᵢuᵢ/Σfᵢ = 550 + 20 × (−12/50) = 545.2",
""
]
],
"a": "Mean daily wage = ₹545.2"
},
{
"n": "Q3",
"q": "The mean pocket allowance is ₹18. Find the missing frequency f.\nAllowance ₹ (children):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">11 – 13</td><td style=\"white-space:nowrap\">13 – 15</td><td style=\"white-space:nowrap\">15 – 17</td><td style=\"white-space:nowrap\">17 – 19</td><td style=\"white-space:nowrap\">19 – 21</td><td style=\"white-space:nowrap\">21 – 23</td><td style=\"white-space:nowrap\">23 – 25</td></tr><tr><th>f</th><td>7</td><td>6</td><td>9</td><td>13</td><td>f</td><td>5</td><td>4</td></tr></tbody></table></div>",
"s": [
[
"Class marks: 12, 14, 16, 18, 20, 22, 24. Σfᵢ = 44 + f",
""
],
[
"Σfᵢxᵢ = 7×12 + 6×14 + 9×16 + 13×18 + 20f + 5×22 + 4×24 = 84 + 84 + 144 + 234 + 20f + 110 + 96 = 752 + 20f",
""
],
[
"Mean = (752 + 20f)/(44 + f) = 18",
"Mean is given as 18."
],
[
"752 + 20f = 792 + 18f → 2f = 40 → f = 20",
""
]
],
"a": "f = 20"
},
{
"n": "Q4",
"q": "Find the mean heartbeats per minute of 30 women.\nHeartbeats (women):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">65 – 68</td><td style=\"white-space:nowrap\">68 – 71</td><td style=\"white-space:nowrap\">71 – 74</td><td style=\"white-space:nowrap\">74 – 77</td><td style=\"white-space:nowrap\">77 – 80</td><td style=\"white-space:nowrap\">80 – 83</td><td style=\"white-space:nowrap\">83 – 86</td></tr><tr><th>f</th><td>2</td><td>4</td><td>3</td><td>8</td><td>7</td><td>4</td><td>2</td></tr></tbody></table></div>",
"s": [
[
"Take the assumed mean a = 75.5 and class size h = 3. Find uᵢ = (xᵢ − a)/h and fᵢuᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>uᵢ</th><th>fᵢuᵢ</th></tr></thead><tbody><tr><td>65 – 68</td><td>2</td><td>66.5</td><td>−3</td><td>−6</td></tr><tr><td>68 – 71</td><td>4</td><td>69.5</td><td>−2</td><td>−8</td></tr><tr><td>71 – 74</td><td>3</td><td>72.5</td><td>−1</td><td>−3</td></tr><tr><td>74 – 77</td><td>8</td><td>75.5</td><td>0</td><td>0</td></tr><tr><td>77 – 80</td><td>7</td><td>78.5</td><td>1</td><td>7</td></tr><tr><td>80 – 83</td><td>4</td><td>81.5</td><td>2</td><td>8</td></tr><tr><td>83 – 86</td><td>2</td><td>84.5</td><td>3</td><td>6</td></tr><tr><td><b>Total</b></td><td><b>30</b></td><td><b></b></td><td><b></b></td><td><b>4</b></td></tr></tbody></table></div>",
"Step-deviation keeps the numbers small: pick a middle class mark as a."
],
[
"Mean = a + h × Σfᵢuᵢ/Σfᵢ = 75.5 + 3 × (4/30) = 75.9",
""
]
],
"a": "Mean = 75.9 beats per minute"
},
{
"n": "Q5",
"q": "Find the mean number of mangoes per box.\nMangoes (boxes):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">50 – 52</td><td style=\"white-space:nowrap\">53 – 55</td><td style=\"white-space:nowrap\">56 – 58</td><td style=\"white-space:nowrap\">59 – 61</td><td style=\"white-space:nowrap\">62 – 64</td></tr><tr><th>f</th><td>15</td><td>110</td><td>135</td><td>115</td><td>25</td></tr></tbody></table></div>",
"s": [
[
"Take the assumed mean a = 57 and class size h = 3. Find uᵢ = (xᵢ − a)/h and fᵢuᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>uᵢ</th><th>fᵢuᵢ</th></tr></thead><tbody><tr><td>50 – 52</td><td>15</td><td>51</td><td>−2</td><td>−30</td></tr><tr><td>53 – 55</td><td>110</td><td>54</td><td>−1</td><td>−110</td></tr><tr><td>56 – 58</td><td>135</td><td>57</td><td>0</td><td>0</td></tr><tr><td>59 – 61</td><td>115</td><td>60</td><td>1</td><td>115</td></tr><tr><td>62 – 64</td><td>25</td><td>63</td><td>2</td><td>50</td></tr><tr><td><b>Total</b></td><td><b>400</b></td><td><b></b></td><td><b></b></td><td><b>25</b></td></tr></tbody></table></div>",
"Step-deviation keeps the numbers small: pick a middle class mark as a."
],
[
"Mean = a + h × Σfᵢuᵢ/Σfᵢ = 57 + 3 × (25/400) = 57.19",
""
],
[
"We chose the step-deviation method because the frequencies are large.",
""
]
],
"a": "Mean = 57.19 mangoes; step-deviation method"
},
{
"n": "Q6",
"q": "Find the mean daily expenditure on food of 25 households.\nExpenditure ₹ (households):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">100 – 150</td><td style=\"white-space:nowrap\">150 – 200</td><td style=\"white-space:nowrap\">200 – 250</td><td style=\"white-space:nowrap\">250 – 300</td><td style=\"white-space:nowrap\">300 – 350</td></tr><tr><th>f</th><td>4</td><td>5</td><td>12</td><td>2</td><td>2</td></tr></tbody></table></div>",
"s": [
[
"Take the assumed mean a = 225 and class size h = 50. Find uᵢ = (xᵢ − a)/h and fᵢuᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>uᵢ</th><th>fᵢuᵢ</th></tr></thead><tbody><tr><td>100 – 150</td><td>4</td><td>125</td><td>−2</td><td>−8</td></tr><tr><td>150 – 200</td><td>5</td><td>175</td><td>−1</td><td>−5</td></tr><tr><td>200 – 250</td><td>12</td><td>225</td><td>0</td><td>0</td></tr><tr><td>250 – 300</td><td>2</td><td>275</td><td>1</td><td>2</td></tr><tr><td>300 – 350</td><td>2</td><td>325</td><td>2</td><td>4</td></tr><tr><td><b>Total</b></td><td><b>25</b></td><td><b></b></td><td><b></b></td><td><b>−7</b></td></tr></tbody></table></div>",
"Step-deviation keeps the numbers small: pick a middle class mark as a."
],
[
"Mean = a + h × Σfᵢuᵢ/Σfᵢ = 225 + 50 × (−7/25) = 211",
""
]
],
"a": "Mean = ₹211"
},
{
"n": "Q7",
"q": "Find the mean concentration of SO₂ (30 localities).\nppm (frequency):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">0 – 0.04</td><td style=\"white-space:nowrap\">0.04 – 0.08</td><td style=\"white-space:nowrap\">0.08 – 0.12</td><td style=\"white-space:nowrap\">0.12 – 0.16</td><td style=\"white-space:nowrap\">0.16 – 0.2</td><td style=\"white-space:nowrap\">0.2 – 0.24</td></tr><tr><th>f</th><td>4</td><td>9</td><td>9</td><td>2</td><td>4</td><td>2</td></tr></tbody></table></div>",
"s": [
[
"Find the class marks xᵢ (mid-points) and fᵢxᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>fᵢxᵢ</th></tr></thead><tbody><tr><td>0 – 0.04</td><td>4</td><td>0.02</td><td>0.08</td></tr><tr><td>0.04 – 0.08</td><td>9</td><td>0.06</td><td>0.54</td></tr><tr><td>0.08 – 0.12</td><td>9</td><td>0.1</td><td>0.9</td></tr><tr><td>0.12 – 0.16</td><td>2</td><td>0.14</td><td>0.28</td></tr><tr><td>0.16 – 0.2</td><td>4</td><td>0.18</td><td>0.72</td></tr><tr><td>0.2 – 0.24</td><td>2</td><td>0.22</td><td>0.44</td></tr><tr><td><b>Total</b></td><td><b>30</b></td><td><b></b></td><td><b>2.96</b></td></tr></tbody></table></div>",
"Class mark = (lower limit + upper limit) ÷ 2."
],
[
"Mean = Σfᵢxᵢ / Σfᵢ = 2.96 / 30 = 0.1 ppm",
"Direct method."
]
],
"a": "Mean ≈ 0.099 ppm"
},
{
"n": "Q8",
"q": "Find the mean number of days a student was absent (40 students).\nDays (students):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">0 – 6</td><td style=\"white-space:nowrap\">6 – 10</td><td style=\"white-space:nowrap\">10 – 14</td><td style=\"white-space:nowrap\">14 – 20</td><td style=\"white-space:nowrap\">20 – 28</td><td style=\"white-space:nowrap\">28 – 38</td><td style=\"white-space:nowrap\">38 – 40</td></tr><tr><th>f</th><td>11</td><td>10</td><td>7</td><td>4</td><td>4</td><td>3</td><td>1</td></tr></tbody></table></div>",
"s": [
[
"Find the class marks xᵢ (mid-points) and fᵢxᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>fᵢxᵢ</th></tr></thead><tbody><tr><td>0 – 6</td><td>11</td><td>3</td><td>33</td></tr><tr><td>6 – 10</td><td>10</td><td>8</td><td>80</td></tr><tr><td>10 – 14</td><td>7</td><td>12</td><td>84</td></tr><tr><td>14 – 20</td><td>4</td><td>17</td><td>68</td></tr><tr><td>20 – 28</td><td>4</td><td>24</td><td>96</td></tr><tr><td>28 – 38</td><td>3</td><td>33</td><td>99</td></tr><tr><td>38 – 40</td><td>1</td><td>39</td><td>39</td></tr><tr><td><b>Total</b></td><td><b>40</b></td><td><b></b></td><td><b>499</b></td></tr></tbody></table></div>",
"Class mark = (lower limit + upper limit) ÷ 2. The classes have different widths, so use the direct method."
],
[
"Mean = Σfᵢxᵢ / Σfᵢ = 499 / 40 = 12.48 days",
"Direct method."
]
],
"a": "Mean = 12.48 days"
},
{
"n": "Q9",
"q": "Find the mean literacy rate of 35 cities.\nLiteracy % (cities):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">45 – 55</td><td style=\"white-space:nowrap\">55 – 65</td><td style=\"white-space:nowrap\">65 – 75</td><td style=\"white-space:nowrap\">75 – 85</td><td style=\"white-space:nowrap\">85 – 95</td></tr><tr><th>f</th><td>3</td><td>10</td><td>11</td><td>8</td><td>3</td></tr></tbody></table></div>",
"s": [
[
"Take the assumed mean a = 70 and class size h = 10. Find uᵢ = (xᵢ − a)/h and fᵢuᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>uᵢ</th><th>fᵢuᵢ</th></tr></thead><tbody><tr><td>45 – 55</td><td>3</td><td>50</td><td>−2</td><td>−6</td></tr><tr><td>55 – 65</td><td>10</td><td>60</td><td>−1</td><td>−10</td></tr><tr><td>65 – 75</td><td>11</td><td>70</td><td>0</td><td>0</td></tr><tr><td>75 – 85</td><td>8</td><td>80</td><td>1</td><td>8</td></tr><tr><td>85 – 95</td><td>3</td><td>90</td><td>2</td><td>6</td></tr><tr><td><b>Total</b></td><td><b>35</b></td><td><b></b></td><td><b></b></td><td><b>−2</b></td></tr></tbody></table></div>",
"Step-deviation keeps the numbers small: pick a middle class mark as a."
],
[
"Mean = a + h × Σfᵢuᵢ/Σfᵢ = 70 + 10 × (−2/35) = 69.43%",
""
]
],
"a": "Mean = 69.43%"
}
],
"13.2": [
{
"n": "Q1",
"q": "Find the mode and the mean of the ages of patients, and interpret them.\nAge (patients):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">5 – 15</td><td style=\"white-space:nowrap\">15 – 25</td><td style=\"white-space:nowrap\">25 – 35</td><td style=\"white-space:nowrap\">35 – 45</td><td style=\"white-space:nowrap\">45 – 55</td><td style=\"white-space:nowrap\">55 – 65</td></tr><tr><th>f</th><td>6</td><td>11</td><td>21</td><td>23</td><td>14</td><td>5</td></tr></tbody></table></div>",
"s": [
[
"The highest frequency is 23, so the modal class is 35 – 45.",
""
],
[
"l = 35, h = 10, f₁ = 23, f₀ = 21, f₂ = 14",
"f₀ is the frequency of the class before, f₂ of the class after."
],
[
"Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h = 35 + [2/11] × 10 = 36.82 years",
""
],
[
"Take the assumed mean a = 40 and class size h = 10. Find uᵢ = (xᵢ − a)/h and fᵢuᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>uᵢ</th><th>fᵢuᵢ</th></tr></thead><tbody><tr><td>5 – 15</td><td>6</td><td>10</td><td>−3</td><td>−18</td></tr><tr><td>15 – 25</td><td>11</td><td>20</td><td>−2</td><td>−22</td></tr><tr><td>25 – 35</td><td>21</td><td>30</td><td>−1</td><td>−21</td></tr><tr><td>35 – 45</td><td>23</td><td>40</td><td>0</td><td>0</td></tr><tr><td>45 – 55</td><td>14</td><td>50</td><td>1</td><td>14</td></tr><tr><td>55 – 65</td><td>5</td><td>60</td><td>2</td><td>10</td></tr><tr><td><b>Total</b></td><td><b>80</b></td><td><b></b></td><td><b></b></td><td><b>−37</b></td></tr></tbody></table></div>",
"Step-deviation keeps the numbers small: pick a middle class mark as a."
],
[
"Mean = a + h × Σfᵢuᵢ/Σfᵢ = 40 + 10 × (−37/80) = 35.38 years",
""
],
[
"Interpretation: most patients admitted are about 36.8 years old, while the average age of a patient is about 35.37 years.",
""
]
],
"a": "Mode ≈ 36.82 years, mean ≈ 35.38 years"
},
{
"n": "Q2",
"q": "Find the modal lifetime of 225 components.<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">0 – 20</td><td style=\"white-space:nowrap\">20 – 40</td><td style=\"white-space:nowrap\">40 – 60</td><td style=\"white-space:nowrap\">60 – 80</td><td style=\"white-space:nowrap\">80 – 100</td><td style=\"white-space:nowrap\">100 – 120</td></tr><tr><th>f</th><td>10</td><td>35</td><td>52</td><td>61</td><td>38</td><td>29</td></tr></tbody></table></div>",
"s": [
[
"The highest frequency is 61, so the modal class is 60 – 80.",
""
],
[
"l = 60, h = 20, f₁ = 61, f₀ = 52, f₂ = 38",
"f₀ is the frequency of the class before, f₂ of the class after."
],
[
"Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h = 60 + [9/32] × 20 = 65.63 hours",
""
]
],
"a": "Mode = 65.625 hours"
},
{
"n": "Q3",
"q": "Find the modal and mean monthly expenditure of 200 families.\nExpenditure ₹ (families):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">1000 – 1500</td><td style=\"white-space:nowrap\">1500 – 2000</td><td style=\"white-space:nowrap\">2000 – 2500</td><td style=\"white-space:nowrap\">2500 – 3000</td><td style=\"white-space:nowrap\">3000 – 3500</td><td style=\"white-space:nowrap\">3500 – 4000</td><td style=\"white-space:nowrap\">4000 – 4500</td><td style=\"white-space:nowrap\">4500 – 5000</td></tr><tr><th>f</th><td>24</td><td>40</td><td>33</td><td>28</td><td>30</td><td>22</td><td>16</td><td>7</td></tr></tbody></table></div>",
"s": [
[
"The highest frequency is 40, so the modal class is 1500 – 2000.",
""
],
[
"l = 1500, h = 500, f₁ = 40, f₀ = 24, f₂ = 33",
"f₀ is the frequency of the class before, f₂ of the class after."
],
[
"Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h = 1500 + [16/23] × 500 = 1847.83",
""
],
[
"Take the assumed mean a = 3250 and class size h = 500. Find uᵢ = (xᵢ − a)/h and fᵢuᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>uᵢ</th><th>fᵢuᵢ</th></tr></thead><tbody><tr><td>1000 – 1500</td><td>24</td><td>1250</td><td>−4</td><td>−96</td></tr><tr><td>1500 – 2000</td><td>40</td><td>1750</td><td>−3</td><td>−120</td></tr><tr><td>2000 – 2500</td><td>33</td><td>2250</td><td>−2</td><td>−66</td></tr><tr><td>2500 – 3000</td><td>28</td><td>2750</td><td>−1</td><td>−28</td></tr><tr><td>3000 – 3500</td><td>30</td><td>3250</td><td>0</td><td>0</td></tr><tr><td>3500 – 4000</td><td>22</td><td>3750</td><td>1</td><td>22</td></tr><tr><td>4000 – 4500</td><td>16</td><td>4250</td><td>2</td><td>32</td></tr><tr><td>4500 – 5000</td><td>7</td><td>4750</td><td>3</td><td>21</td></tr><tr><td><b>Total</b></td><td><b>200</b></td><td><b></b></td><td><b></b></td><td><b>−235</b></td></tr></tbody></table></div>",
"Step-deviation keeps the numbers small: pick a middle class mark as a."
],
[
"Mean = a + h × Σfᵢuᵢ/Σfᵢ = 3250 + 500 × (−235/200) = 2662.5",
""
]
],
"a": "Mode ≈ ₹1847.83, mean = ₹2662.5"
},
{
"n": "Q4",
"q": "Find the mode and mean of the teacher–student ratio and interpret them.\nStudents per teacher (states):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">15 – 20</td><td style=\"white-space:nowrap\">20 – 25</td><td style=\"white-space:nowrap\">25 – 30</td><td style=\"white-space:nowrap\">30 – 35</td><td style=\"white-space:nowrap\">35 – 40</td><td style=\"white-space:nowrap\">40 – 45</td><td style=\"white-space:nowrap\">45 – 50</td><td style=\"white-space:nowrap\">50 – 55</td></tr><tr><th>f</th><td>3</td><td>8</td><td>9</td><td>10</td><td>3</td><td>0</td><td>0</td><td>2</td></tr></tbody></table></div>",
"s": [
[
"The highest frequency is 10, so the modal class is 30 – 35.",
""
],
[
"l = 30, h = 5, f₁ = 10, f₀ = 9, f₂ = 3",
"f₀ is the frequency of the class before, f₂ of the class after."
],
[
"Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h = 30 + [1/8] × 5 = 30.63",
""
],
[
"Take the assumed mean a = 32.5 and class size h = 5. Find uᵢ = (xᵢ − a)/h and fᵢuᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>uᵢ</th><th>fᵢuᵢ</th></tr></thead><tbody><tr><td>15 – 20</td><td>3</td><td>17.5</td><td>−3</td><td>−9</td></tr><tr><td>20 – 25</td><td>8</td><td>22.5</td><td>−2</td><td>−16</td></tr><tr><td>25 – 30</td><td>9</td><td>27.5</td><td>−1</td><td>−9</td></tr><tr><td>30 – 35</td><td>10</td><td>32.5</td><td>0</td><td>0</td></tr><tr><td>35 – 40</td><td>3</td><td>37.5</td><td>1</td><td>3</td></tr><tr><td>40 – 45</td><td>0</td><td>42.5</td><td>2</td><td>0</td></tr><tr><td>45 – 50</td><td>0</td><td>47.5</td><td>3</td><td>0</td></tr><tr><td>50 – 55</td><td>2</td><td>52.5</td><td>4</td><td>8</td></tr><tr><td><b>Total</b></td><td><b>35</b></td><td><b></b></td><td><b></b></td><td><b>−23</b></td></tr></tbody></table></div>",
"Step-deviation keeps the numbers small: pick a middle class mark as a."
],
[
"Mean = a + h × Σfᵢuᵢ/Σfᵢ = 32.5 + 5 × (−23/35) = 29.21",
""
],
[
"Most states/UTs have about 30.6 students per teacher; the average is about 29.2.",
""
]
],
"a": "Mode ≈ 30.6, mean ≈ 29.2"
},
{
"n": "Q5",
"q": "Find the mode of the runs scored by top batsmen.\nRuns (batsmen):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">3000 – 4000</td><td style=\"white-space:nowrap\">4000 – 5000</td><td style=\"white-space:nowrap\">5000 – 6000</td><td style=\"white-space:nowrap\">6000 – 7000</td><td style=\"white-space:nowrap\">7000 – 8000</td><td style=\"white-space:nowrap\">8000 – 9000</td><td style=\"white-space:nowrap\">9000 – 10000</td><td style=\"white-space:nowrap\">10000 – 11000</td></tr><tr><th>f</th><td>4</td><td>18</td><td>9</td><td>7</td><td>6</td><td>3</td><td>1</td><td>1</td></tr></tbody></table></div>",
"s": [
[
"The highest frequency is 18, so the modal class is 4000 – 5000.",
""
],
[
"l = 4000, h = 1000, f₁ = 18, f₀ = 4, f₂ = 9",
"f₀ is the frequency of the class before, f₂ of the class after."
],
[
"Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h = 4000 + [14/23] × 1000 = 4608.7 runs",
""
]
],
"a": "Mode ≈ 4608.7 runs"
},
{
"n": "Q6",
"q": "Find the mode of the number of cars passing a spot in 100 periods.\nCars (frequency):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">0 – 10</td><td style=\"white-space:nowrap\">10 – 20</td><td style=\"white-space:nowrap\">20 – 30</td><td style=\"white-space:nowrap\">30 – 40</td><td style=\"white-space:nowrap\">40 – 50</td><td style=\"white-space:nowrap\">50 – 60</td><td style=\"white-space:nowrap\">60 – 70</td><td style=\"white-space:nowrap\">70 – 80</td></tr><tr><th>f</th><td>7</td><td>14</td><td>13</td><td>12</td><td>20</td><td>11</td><td>15</td><td>8</td></tr></tbody></table></div>",
"s": [
[
"The highest frequency is 20, so the modal class is 40 – 50.",
""
],
[
"l = 40, h = 10, f₁ = 20, f₀ = 12, f₂ = 11",
"f₀ is the frequency of the class before, f₂ of the class after."
],
[
"Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h = 40 + [8/17] × 10 = 44.71 cars",
""
]
],
"a": "Mode ≈ 44.7 cars"
}
],
"13.3": [
{
"n": "Q1",
"q": "Find the median, mean and mode of the monthly electricity consumption of 68 consumers, and compare them.\nUnits (consumers):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">65 – 85</td><td style=\"white-space:nowrap\">85 – 105</td><td style=\"white-space:nowrap\">105 – 125</td><td style=\"white-space:nowrap\">125 – 145</td><td style=\"white-space:nowrap\">145 – 165</td><td style=\"white-space:nowrap\">165 – 185</td><td style=\"white-space:nowrap\">185 – 205</td></tr><tr><th>f</th><td>4</td><td>5</td><td>13</td><td>20</td><td>14</td><td>8</td><td>4</td></tr></tbody></table></div>",
"s": [
[
"Make the cumulative frequency (cf) column:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>f</th><th>cf</th></tr></thead><tbody><tr><td>65 – 85</td><td>4</td><td>4</td></tr><tr><td>85 – 105</td><td>5</td><td>9</td></tr><tr><td>105 – 125</td><td>13</td><td>22</td></tr><tr><td>125 – 145</td><td>20</td><td>42</td></tr><tr><td>145 – 165</td><td>14</td><td>56</td></tr><tr><td>165 – 185</td><td>8</td><td>64</td></tr><tr><td>185 – 205</td><td>4</td><td>68</td></tr></tbody></table></div>",
"cf = running total of frequencies."
],
[
"n = 68, so n/2 = 34. The first cf ≥ 34 is 42, so the median class is 125 – 145.",
""
],
[
"l = 125, cf (before) = 22, f = 20, h = 20",
""
],
[
"Median = l + [(n/2 − cf)/f] × h = 125 + [(34 − 22)/20] × 20 = 137",
""
],
[
"Take the assumed mean a = 135 and class size h = 20. Find uᵢ = (xᵢ − a)/h and fᵢuᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>uᵢ</th><th>fᵢuᵢ</th></tr></thead><tbody><tr><td>65 – 85</td><td>4</td><td>75</td><td>−3</td><td>−12</td></tr><tr><td>85 – 105</td><td>5</td><td>95</td><td>−2</td><td>−10</td></tr><tr><td>105 – 125</td><td>13</td><td>115</td><td>−1</td><td>−13</td></tr><tr><td>125 – 145</td><td>20</td><td>135</td><td>0</td><td>0</td></tr><tr><td>145 – 165</td><td>14</td><td>155</td><td>1</td><td>14</td></tr><tr><td>165 – 185</td><td>8</td><td>175</td><td>2</td><td>16</td></tr><tr><td>185 – 205</td><td>4</td><td>195</td><td>3</td><td>12</td></tr><tr><td><b>Total</b></td><td><b>68</b></td><td><b></b></td><td><b></b></td><td><b>7</b></td></tr></tbody></table></div>",
"Step-deviation keeps the numbers small: pick a middle class mark as a."
],
[
"Mean = a + h × Σfᵢuᵢ/Σfᵢ = 135 + 20 × (7/68) = 137.06",
""
],
[
"The highest frequency is 20, so the modal class is 125 – 145.",
""
],
[
"l = 125, h = 20, f₁ = 20, f₀ = 13, f₂ = 14",
"f₀ is the frequency of the class before, f₂ of the class after."
],
[
"Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h = 125 + [7/13] × 20 = 135.77",
""
],
[
"The three measures are almost equal, so the data is spread fairly evenly around the middle.",
""
]
],
"a": "Median = 137, mean ≈ 137.06, mode ≈ 135.77 units"
},
{
"n": "Q2",
"q": "The median of the distribution is 28.5. Find x and y.\n0–10: 5, 10–20: x, 20–30: 20, 30–40: 15, 40–50: y, 50–60: 5 (total 60)",
"s": [
[
"n = 60: 5 + x + 20 + 15 + y + 5 = 60, so x + y = 15",
"All frequencies add to 60."
],
[
"Median 28.5 lies in 20 – 30, so this is the median class: l = 20, f = 20, h = 10, cf before = 5 + x",
""
],
[
"28.5 = 20 + [(30 − 5 − x)/20] × 10 → 8.5 = (25 − x)/2 → x = 8",
""
],
[
"y = 15 − 8 = 7",
""
]
],
"a": "x = 8, y = 7"
},
{
"n": "Q3",
"q": "Find the median age of 100 policy holders (ages 18 to below 60), given \"less than\" cumulative frequencies:\nBelow 20: 2, below 25: 6, below 30: 24, below 35: 45, below 40: 78, below 45: 89, below 50: 92, below 55: 98, below 60: 100",
"s": [
[
"Turn the \"below\" table into classes. Frequencies are differences of the cumulative values: 18–20: 2, 20–25: 4, 25–30: 18, 30–35: 21, 35–40: 33, 40–45: 11, 45–50: 3, 50–55: 6, 55–60: 2",
"The given numbers are already the cf column."
],
[
"n = 100, so n/2 = 50. The first cf ≥ 50 is 78, so the median class is 35 – 40.",
""
],
[
"l = 35, cf (before) = 45, f = 33, h = 5",
""
],
[
"Median = l + [(n/2 − cf)/f] × h = 35 + [(50 − 45)/33] × 5 = 35.76 years",
""
]
],
"a": "Median ≈ 35.76 years"
},
{
"n": "Q4",
"q": "Find the median length of 40 leaves.\n118–126: 3, 127–135: 5, 136–144: 9, 145–153: 12, 154–162: 5, 163–171: 4, 172–180: 2",
"s": [
[
"Make the classes continuous by subtracting 0.5 from each lower limit and adding 0.5 to each upper limit: 117.5–126.5, 126.5–135.5, …",
"There is a gap of 1 between classes, so split it equally."
],
[
"Make the cumulative frequency (cf) column:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>f</th><th>cf</th></tr></thead><tbody><tr><td>117.5 – 126.5</td><td>3</td><td>3</td></tr><tr><td>126.5 – 135.5</td><td>5</td><td>8</td></tr><tr><td>135.5 – 144.5</td><td>9</td><td>17</td></tr><tr><td>144.5 – 153.5</td><td>12</td><td>29</td></tr><tr><td>153.5 – 162.5</td><td>5</td><td>34</td></tr><tr><td>162.5 – 171.5</td><td>4</td><td>38</td></tr><tr><td>171.5 – 180.5</td><td>2</td><td>40</td></tr></tbody></table></div>",
"cf = running total of frequencies."
],
[
"n = 40, so n/2 = 20. The first cf ≥ 20 is 29, so the median class is 144.5 – 153.5.",
""
],
[
"l = 144.5, cf (before) = 17, f = 12, h = 9",
""
],
[
"Median = l + [(n/2 − cf)/f] × h = 144.5 + [(20 − 17)/12] × 9 = 146.75 mm",
""
]
],
"a": "Median = 146.75 mm"
},
{
"n": "Q5",
"q": "Find the median lifetime of 400 neon lamps.\nHours (lamps):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">1500 – 2000</td><td style=\"white-space:nowrap\">2000 – 2500</td><td style=\"white-space:nowrap\">2500 – 3000</td><td style=\"white-space:nowrap\">3000 – 3500</td><td style=\"white-space:nowrap\">3500 – 4000</td><td style=\"white-space:nowrap\">4000 – 4500</td><td style=\"white-space:nowrap\">4500 – 5000</td></tr><tr><th>f</th><td>14</td><td>56</td><td>60</td><td>86</td><td>74</td><td>62</td><td>48</td></tr></tbody></table></div>",
"s": [
[
"Make the cumulative frequency (cf) column:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>f</th><th>cf</th></tr></thead><tbody><tr><td>1500 – 2000</td><td>14</td><td>14</td></tr><tr><td>2000 – 2500</td><td>56</td><td>70</td></tr><tr><td>2500 – 3000</td><td>60</td><td>130</td></tr><tr><td>3000 – 3500</td><td>86</td><td>216</td></tr><tr><td>3500 – 4000</td><td>74</td><td>290</td></tr><tr><td>4000 – 4500</td><td>62</td><td>352</td></tr><tr><td>4500 – 5000</td><td>48</td><td>400</td></tr></tbody></table></div>",
"cf = running total of frequencies."
],
[
"n = 400, so n/2 = 200. The first cf ≥ 200 is 216, so the median class is 3000 – 3500.",
""
],
[
"l = 3000, cf (before) = 130, f = 86, h = 500",
""
],
[
"Median = l + [(n/2 − cf)/f] × h = 3000 + [(200 − 130)/86] × 500 = 3406.98 hours",
""
]
],
"a": "Median ≈ 3406.98 hours"
},
{
"n": "Q6",
"q": "Find the median, mean and modal number of letters in 100 surnames.\nLetters (surnames):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">1 – 4</td><td style=\"white-space:nowrap\">4 – 7</td><td style=\"white-space:nowrap\">7 – 10</td><td style=\"white-space:nowrap\">10 – 13</td><td style=\"white-space:nowrap\">13 – 16</td><td style=\"white-space:nowrap\">16 – 19</td></tr><tr><th>f</th><td>6</td><td>30</td><td>40</td><td>16</td><td>4</td><td>4</td></tr></tbody></table></div>",
"s": [
[
"Make the cumulative frequency (cf) column:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>f</th><th>cf</th></tr></thead><tbody><tr><td>1 – 4</td><td>6</td><td>6</td></tr><tr><td>4 – 7</td><td>30</td><td>36</td></tr><tr><td>7 – 10</td><td>40</td><td>76</td></tr><tr><td>10 – 13</td><td>16</td><td>92</td></tr><tr><td>13 – 16</td><td>4</td><td>96</td></tr><tr><td>16 – 19</td><td>4</td><td>100</td></tr></tbody></table></div>",
"cf = running total of frequencies."
],
[
"n = 100, so n/2 = 50. The first cf ≥ 50 is 76, so the median class is 7 – 10.",
""
],
[
"l = 7, cf (before) = 36, f = 40, h = 3",
""
],
[
"Median = l + [(n/2 − cf)/f] × h = 7 + [(50 − 36)/40] × 3 = 8.05",
""
],
[
"Take the assumed mean a = 8.5 and class size h = 3. Find uᵢ = (xᵢ − a)/h and fᵢuᵢ:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>fᵢ</th><th>xᵢ</th><th>uᵢ</th><th>fᵢuᵢ</th></tr></thead><tbody><tr><td>1 – 4</td><td>6</td><td>2.5</td><td>−2</td><td>−12</td></tr><tr><td>4 – 7</td><td>30</td><td>5.5</td><td>−1</td><td>−30</td></tr><tr><td>7 – 10</td><td>40</td><td>8.5</td><td>0</td><td>0</td></tr><tr><td>10 – 13</td><td>16</td><td>11.5</td><td>1</td><td>16</td></tr><tr><td>13 – 16</td><td>4</td><td>14.5</td><td>2</td><td>8</td></tr><tr><td>16 – 19</td><td>4</td><td>17.5</td><td>3</td><td>12</td></tr><tr><td><b>Total</b></td><td><b>100</b></td><td><b></b></td><td><b></b></td><td><b>−6</b></td></tr></tbody></table></div>",
"Step-deviation keeps the numbers small: pick a middle class mark as a."
],
[
"Mean = a + h × Σfᵢuᵢ/Σfᵢ = 8.5 + 3 × (−6/100) = 8.32",
""
],
[
"The highest frequency is 40, so the modal class is 7 – 10.",
""
],
[
"l = 7, h = 3, f₁ = 40, f₀ = 30, f₂ = 16",
"f₀ is the frequency of the class before, f₂ of the class after."
],
[
"Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h = 7 + [10/34] × 3 = 7.88",
""
]
],
"a": "Median = 8.05, mean = 8.32, mode ≈ 7.88"
},
{
"n": "Q7",
"q": "Find the median weight of 30 students.\nWeight kg (students):<div class=\"scroll\" style=\"margin-top:8px;font:500 14px Inter,sans-serif\"><table><tbody><tr><th>Class</th><td style=\"white-space:nowrap\">40 – 45</td><td style=\"white-space:nowrap\">45 – 50</td><td style=\"white-space:nowrap\">50 – 55</td><td style=\"white-space:nowrap\">55 – 60</td><td style=\"white-space:nowrap\">60 – 65</td><td style=\"white-space:nowrap\">65 – 70</td><td style=\"white-space:nowrap\">70 – 75</td></tr><tr><th>f</th><td>2</td><td>3</td><td>8</td><td>6</td><td>6</td><td>3</td><td>2</td></tr></tbody></table></div>",
"s": [
[
"Make the cumulative frequency (cf) column:<div class=\"scroll\"><table><thead><tr><th>Class</th><th>f</th><th>cf</th></tr></thead><tbody><tr><td>40 – 45</td><td>2</td><td>2</td></tr><tr><td>45 – 50</td><td>3</td><td>5</td></tr><tr><td>50 – 55</td><td>8</td><td>13</td></tr><tr><td>55 – 60</td><td>6</td><td>19</td></tr><tr><td>60 – 65</td><td>6</td><td>25</td></tr><tr><td>65 – 70</td><td>3</td><td>28</td></tr><tr><td>70 – 75</td><td>2</td><td>30</td></tr></tbody></table></div>",
"cf = running total of frequencies."
],
[
"n = 30, so n/2 = 15. The first cf ≥ 15 is 19, so the median class is 55 – 60.",
""
],
[
"l = 55, cf (before) = 13, f = 6, h = 5",
""
],
[
"Median = l + [(n/2 − cf)/f] × h = 55 + [(15 − 13)/6] × 5 = 56.67 kg",
""
]
],
"a": "Median ≈ 56.67 kg"
}
]
},
mistakes:[
 {q:'Median: n = 50. cf column: 5, 13, 28, 44, 50 (classes of width 10 starting at 0).',s:['n/2 = 25','Median class is 30–40 because 25 is close to 28 and 44','…'],w:1,e:'The median class is the first class whose cf is at least n/2. 28 ≥ 25, so the median class is 20–30.'},
 {q:'Mode: modal class 30–40, f₁ = 16, f₀ = 15, f₂ = 6.',s:['Mode = l + (f₁ − f₀)/(2f₁ − f₀ − f₂) × h','= 30 + (16 − 6)/(32 − 15 − 6) × 10','= 39.09'],w:1,e:'The top is f₁ − f₀ = 16 − 15 = 1 (the class before), not f₁ − f₂. Mode ≈ 30.91.'},
 {q:'Median of a distribution with classes 118–126, 127–135, …',s:['Median class 145–153, so l = 145','…'],w:0,e:'The classes have gaps. Make them continuous first: l = 144.5.'}],
cards:[['Class mark?','(upper limit + lower limit) ÷ 2'],['Mean (direct)?','Σfᵢxᵢ / Σfᵢ'],['Step-deviation mean?','a + h × Σfᵢuᵢ / Σfᵢ'],['Mode formula?','l + (f₁ − f₀)/(2f₁ − f₀ − f₂) × h'],['Median formula?','l + (n/2 − cf)/f × h'],['Modal class?','Class with the highest frequency'],['Median class?','First class with cf ≥ n/2'],['cf in the median formula is…','cf of the class before the median class']],
mcq:[
 ['The class mark of 10–20 is…',['15','10','20','30'],'(10 + 20)/2.'],
 ['The modal class is the class with…',['the highest frequency','the highest cf','the middle position','the lowest frequency'],'Mode = most frequent.'],
 ['In the median formula, cf is the cumulative frequency of…',['the class before the median class','the median class','the last class','the first class'],'Preceding class.'],
 ['For step-deviation, uᵢ = …',['(xᵢ − a)/h','xᵢ − a','xᵢ/h','(a − xᵢ)/h'],'Divide the deviation by h.'],
 ['Which measure is best for "most common shoe size"?',['Mode','Mean','Median','Range'],'Most frequent value.'],
 ['If n = 68, then n/2 = …',['34','68','17','35'],'Half of n.'],
 ['Mean of 0–2: 1, 2–4: 2, 4–6: 1, 6–8: 5, 8–10: 6, 10–12: 2, 12–14: 3 is…',['8.1','7.5','8.5','9'],'Σfx = 162, n = 20.'],
 ['The mean pocket money is ₹18 and the missing frequency f satisfies (752 + 20f)/(44 + f) = 18. f = …',['20','18','16','22'],'2f = 40.'],
 ['Classes 118–126, 127–135 become continuous as…',['117.5–126.5, 126.5–135.5','118–127, 127–136','118.5–126.5, 127.5–135.5','117–126, 126–135'],'Subtract and add 0.5.'],
 ['The mode of lifetimes with modal class 60–80, f₁ = 61, f₀ = 52, f₂ = 38 is…',['65.625 h','61 h','70 h','63.5 h'],'60 + 9/32 × 20.'],
 ['If median = 28.5 and the median class is 20–30 with f = 20, cf before = 5 + x, n = 60, then x = …',['8','7','5','10'],'8.5 = (25 − x)/2.'],
 ['Which method is used when classes have unequal widths?',['Direct method','Step-deviation method','Either always','Neither'],'Step-deviation needs a common h.'],
 ['For the electricity data, mean, median and mode were about 137, 137 and 136. This shows the data is…',['fairly evenly spread around the middle','very uneven','wrong','all the same value'],'They nearly coincide.'],
 ['Σfᵢ = 50 and Σfᵢxᵢ = 1350. The mean is…',['27','25','30','1350'],'1350/50.'],
 ['The empirical relation between mean, median and mode is…',['3 Median = Mode + 2 Mean','Mode = Mean + Median','Mean = 3 Median − Mode','Median = Mode − Mean'],'A rough rule for moderately skewed data.']],
tips:['Always show the table with xᵢ, fᵢ and fᵢxᵢ (or uᵢ, fᵢuᵢ). It carries most of the marks.','Write the formula, then list l, h, f₁, f₀, f₂ (or l, cf, f, h) before substituting.','Check that your mean, median and mode lie inside the range of the data; the mode and median must lie inside their classes.','Make classes continuous before finding the median or mode.','In "find the missing frequency" questions, form an equation from the given mean or median.']
};
