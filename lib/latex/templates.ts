/**
 * LaTeX template system for different resume styles
 * Supports: modern, minimal, creative
 */

export const LATEX_TEMPLATES = {
  modern: (data: {
    name: string;
    email: string;
    phone: string;
    bio: string;
    achievements: string[];
    technicalSkills: string[];
    experience: Array<{
      company: string;
      role: string;
      duration: string;
      achievements: string[];
    }>;
    education: Array<{
      school: string;
      degree: string;
      field: string;
    }>;
  }) => `\\documentclass[10pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{geometry}
\\usepackage{xcolor}
\\usepackage{hyperref}
\\usepackage{fontawesome5}
\\usepackage{titlesec}

\\geometry{margin=0.75in}
\\definecolor{accent}{RGB}{59, 130, 246}
\\hypersetup{colorlinks=true, linkcolor=accent, urlcolor=accent}

\\titleformat{\\section}{\\Large\\bfseries\\color{accent}}{}{0em}{}[\\hrule]

\\begin{document}

% Header
\\begin{center}
  \\textbf{\\Large ${data.name}}\\\\
  \\textit{${data.bio}}\\\\
  \\small \\faEnvelope \\ ${data.email} \\ \\bullet \\ \\faPhone \\ ${data.phone}
\\end{center}

% Professional Summary
\\section*{Professional Summary}
${data.achievements.slice(0, 3).map((a) => `\\item ${a}`).join("\\n")}

% Technical Skills
\\section*{Technical Skills}
${data.technicalSkills.map((skill) => `\\textbf{${skill}}`).join(" \\textbullet \\ ")}

% Experience
\\section*{Professional Experience}
${data.experience
  .map(
    (exp) => `
\\subsection*{${exp.role} @ ${exp.company}}
\\textit{${exp.duration}}
\\begin{itemize}
  ${exp.achievements.map((a) => `\\item ${a}`).join("\\n  ")}
\\end{itemize}
`
  )
  .join("\n")}

% Education
\\section*{Education}
${data.education
  .map(
    (edu) =>
      `\\item \\textbf{${edu.degree}} in ${edu.field} --- ${edu.school}`
  )
  .join("\\n")}

\\end{document}`,

  minimal: (data: {
    name: string;
    email: string;
    phone: string;
    bio: string;
    achievements: string[];
    technicalSkills: string[];
    experience: Array<{
      company: string;
      role: string;
      duration: string;
      achievements: string[];
    }>;
    education: Array<{
      school: string;
      degree: string;
      field: string;
    }>;
  }) => `\\documentclass[11pt]{article}
\\usepackage[letterpaper,margin=0.5in]{geometry}
\\usepackage{hyperref}

\\renewcommand{\\normalsize}{\\fontsize{10}{11}\\selectfont}

\\begin{document}
\\pagestyle{empty}

% Header
{\\centering
\\large\\textbf{${data.name}}

${data.email} | ${data.phone}

${data.bio}

}

\\section*{SKILLS}
${data.technicalSkills.join(", ")}

\\section*{EXPERIENCE}
${data.experience
  .map(
    (exp) => `
\\noindent\\textbf{${exp.role}} --- \\textit{${exp.company}} \\hfill ${exp.duration}

${exp.achievements.map((a) => `• ${a}`).join("\n")}
`
  )
  .join("\n")}

\\section*{EDUCATION}
${data.education
  .map(
    (edu) =>
      `\\textbf{${edu.degree}} in ${edu.field} | ${edu.school}`
  )
  .join("\\\\\n")}

\\end{document}`,

  creative: (data: {
    name: string;
    email: string;
    phone: string;
    bio: string;
    achievements: string[];
    technicalSkills: string[];
    experience: Array<{
      company: string;
      role: string;
      duration: string;
      achievements: string[];
    }>;
    education: Array<{
      school: string;
      degree: string;
      field: string;
    }>;
  }) => `\\documentclass[10pt]{article}
\\usepackage[a4paper,margin=0.7in]{geometry}
\\usepackage{xcolor}
\\usepackage{tikz}
\\usepackage{fontawesome5}
\\usepackage{hyperref}

\\definecolor{primary}{RGB}{31, 41, 55}
\\definecolor{secondary}{RGB}{99, 102, 241}
\\definecolor{accent}{RGB}{139, 92, 246}

\\hypersetup{colorlinks=true, urlcolor=secondary}

\\begin{document}
\\thispagestyle{empty}

% Header with visual elements
\\begin{tikzpicture}[remember picture,overlay]
  \\draw[secondary,line width=3pt] (0,\\textheight-1) -- (\\textwidth,\\textheight-1);
\\end{tikzpicture}

\\begin{center}
  \\textcolor{primary}{\\LARGE\\textbf{${data.name}}} \\\\[0.3cm]
  \\textcolor{secondary}{\\large ${data.bio}} \\\\[0.2cm]
  \\textcolor{primary}{\\faEnvelope \\ ${data.email} \\quad \\faPhone \\ ${data.phone}}
\\end{center}

\\vspace{0.3cm}

% Highlights
\\noindent\\textbf{\\textcolor{accent}{Key Achievements}} \\\\
${data.achievements
  .slice(0, 3)
  .map((a) => `• ${a}`)
  .join("\n")}

\\vspace{0.3cm}

\\noindent\\textbf{\\textcolor{accent}{Technical Skills}} \\\\
${data.technicalSkills.map((skill) => `${skill}`).join(", ")}

\\vspace{0.3cm}

\\noindent\\textbf{\\textcolor{accent}{Experience}} \\\\
${data.experience
  .map(
    (exp) => `
\\textbf{${exp.role}} | \\textit{${exp.company}} \\hfill ${exp.duration}

${exp.achievements.map((a) => `  • ${a}`).join("\n")}
`
  )
  .join("\n")}

\\vspace{0.3cm}

\\noindent\\textbf{\\textcolor{accent}{Education}} \\\\
${data.education
  .map(
    (edu) =>
      `${edu.degree} in ${edu.field} --- ${edu.school}`
  )
  .join("\\\\\n")}

\\end{document}`,
};
