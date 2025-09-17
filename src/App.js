import React, { useState } from "react";

const initialValuesData = [
  {
    id: "respect",
    title: "Value 1: Respect",
    questions: [
      "Can you describe a time when you had to work with someone from a different background or with different beliefs than yours? How did you ensure mutual respect in that situation?",
      "Tell me about a time when you had a disagreement with a colleague. How did you handle it while maintaining respect for each other?",
      "Give me an example of a situation where you had to work with someone who was difficult to get along with. How did you approach the relationship to ensure respect and collaboration?",
      "Imagine you are working on a team project, and a team member consistently interrupts others during meetings. How would you address this behaviour while respecting their contributions and maintaining a positive team atmosphere?",
      "You notice that a colleague consistently arrives late to team meetings, which disrupts the schedule. How would you approach this situation while respecting their time and commitment?",
    ],
  },
  {
    id: "transparency",
    title: "Value 2: Transparency",
    questions: [
      "Can you give an example of a time when you had to communicate transparently in a team setting?",
      "What steps would you take to promote a culture of transparency within a team or organization?",
      "How do you handle situations where information might be sensitive or confidential, but there is a need for transparency?",
      "Have you ever experienced a lack of transparency in a previous role? How did you handle it?",
    ],
  },
  {
    id: "adaptability",
    title: "Value 3: Adaptability",
    questions: [
      "Can you describe a situation where you were given a new task or responsibility that was outside of your comfort zone? How did you approach it?",
      "Give an example of when you had to quickly learn a new skill or tool to complete a task or project. How did you go about it?",
      "Have you ever faced a setback or obstacle while working on a project or task? How did you adapt and continue to make progress?",
      "Describe a situation where you had to change your approach or strategy midway through a project due to new information or unexpected challenges. How did you handle it?",
      "Tell me about a time when you had to adapt to a significant change in your work or academic environment. How did you handle it?",
    ],
  },
  {
    id: "collaboration",
    title: "Value 4: Collaboration",
    questions: [
      "Describe a situation where you had to work with someone who had a different working style or personality than yours. How did you handle the collaboration, and what was the outcome?",
      "Give an example of a successful collaboration experience you've had. What factors do you think contributed to the success of that collaboration?",
      "How do you handle disagreements or conflicts within a team environment? Can you share an example of a time when you successfully resolved a conflict with a teammate?",
      "How do you prioritize tasks and manage your time when working on a team project with deadlines? Can you provide an example from your previous experiences?",
      "Can you provide an example of a time when you worked as part of a team to achieve a goal or complete a project? What was your role, and how did you contribute?",
    ],
  },
  {
    id: "customer",
    title: "Value 5: Focus on Customer",
    questions: [
      "Can you describe a time when you went above and beyond to help a customer or client? What was the outcome?",
      "Tell me about a situation where you had to handle a difficult customer. How did you approach the situation and what was the result?",
      "How do you ensure that you understand the needs and expectations of customers or clients? Can you provide an example?",
      "Have you ever encountered a situation where you had to deliver bad news to a customer? How did you handle it?",
      "How do you handle a situation where a customer is dissatisfied with your company's product or service?",
      "How do you stay motivated to deliver excellent customer service, especially during busy or challenging times?",
    ],
  },
  {
    id: "innovation",
    title: "Value 6: Innovation",
    questions: [
      "Describe a situation where you generated a creative idea to solve a problem. What was the idea, and what impact did it have?",
      "Can you give an example of a time you faced a challenge that required thinking outside the box? What was your approach, and what was the result?",
      "Can you share an experience where you had to adapt your innovative idea based on feedback or unforeseen circumstances? What adjustments did you make?",
      "Have you ever proposed an idea that didn’t work out as planned? How did you respond to the failure, and what did you learn from it?",
      "Give an example of a process or system you improved through innovation. What was the original process, and what changes did you implement?",
    ],
  },
];

const styles = {
  container: {
    padding: 20,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana",
    background: "#f7fafc",
    color: "#333333ff",
  },
  heading2: {
    color: "#1e4489", // brand blue
    borderBottom: "2px solid #bd2331", // brand red
    paddingBottom: 8,
  },
  inputLabel: {
    fontWeight: 500,
    marginTop: 20,
    display: "block",
  },
  inputStyle: {
    width: "100%",
    padding: 10,
    marginTop: 4,
    border: "1px solid #ccc",
    borderRadius: 5,
    boxSizing: "border-box",
  },
  textareaStyle: {
    width: "100%",
    height: 80,
    padding: 10,
    marginTop: 4,
    border: "1px solid #ccc",
    borderRadius: 5,
    boxSizing: "border-box",
    resize: "vertical",
  },
  questionBlock: {
    backgroundColor: "white",
    border: "1px solid #ccc",
    borderRadius: 10,
    padding: 16,
    marginBottom: 30,
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  questionBlockTitle: {
    color: "#5a2e9d", // secondary purple
    marginTop: 0,
    marginBottom: 12,
    fontWeight: 700,
    fontSize: 20,
  },
  carTable: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 10,
  },
  carTableTh: {
    border: "1px solid #ccc",
    padding: 8,
    verticalAlign: "top",
    backgroundColor: "#e9f5f2",
    textAlign: "center",
  },
  carTableTd: {
    border: "1px solid #ccc",
    padding: 8,
    verticalAlign: "top",
  },
  btnGroup: {
    marginTop: 30,
  },
  btn: {
    padding: "12px 24px",
    backgroundColor: "#bd2331", // brand red
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 16,
    marginRight: 10,
    textDecoration: "none",
    display: "inline-block",
  },
  tableStyle: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 10,
  },
  thStyle: {
    border: "1px solid #ccc",
    padding: 10,
    backgroundColor: "#3fabe0", // secondary blue
    fontWeight: 600,
    fontSize: 16,
    textAlign: "center",
    color: "black",
  },
  tdStyle: {
    border: "1px solid #ccc",
    padding: 8,
    verticalAlign: "top",
    backgroundColor: "white",
  },
  signatureTable: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 10,
    marginBottom: 25,
  },
  signatureTh: {
    border: "1px solid #000000",
    padding: 10,
    backgroundColor: "#e9f5f2",
    color: "black",
    fontWeight: 600,
    textAlign: "center",
    fontSize: 16,
  },
  // signatureBox: {
  //   border: "1px solid #000000",
  //   height: 60,
  //   textAlign: "center",
  //   backgroundColor: "#fff",
  //   verticalAlign: "middle",
  //   position: "relative",
  // },
  signatureBox: {
    border: "1px solid #000000",
    height: 80, // fixed
    minWidth: 180,
    textAlign: "center",
    backgroundColor: "#fff",
    verticalAlign: "middle",
    padding: 0,
  },
  signatureImg: {
    maxHeight: 56,
    maxWidth: "90%",
    objectFit: "contain",
    display: "block",
    margin: "8px auto 4px auto",
  },

  signatureInput: {
    marginTop: 4,
    width: "95%",
  },
//   signatureImg: {
//     maxHeight: 58,
//     maxWidth: "95%",
//     objectFit: "contain",
//     display: "block",
//     margin: "0 auto",
//   }
};


export default function InterviewAssessmentForm() {
  const [formData, setFormData] = useState({
    candidateName: "",
    interviewDate: "",
    interviewerName: "",
    position: "",
    location: "",
    strengths: "",
    improvementAreas: "",
    finalRecommendation: "",
    overallComments: "",
    behavioralAnswers: initialValuesData.map(() => ({
      selectedQuestions: [],
      notes: { circumstance: "", action: "", result: "" },
    })),
  });

  // Signature image state for each box
  const [signatures, setSignatures] = useState({
    hiringManager: null,
    reviewingManager: null,
    divisionHR: null,
  });

  const updateField = (field, value) => {
    setFormData((f) => ({ ...f, [field]: value }));
  };

  const toggleBehavioralQuestion = (valueIndex, questionIndex) => {
    setFormData((f) => {
      const answersCopy = f.behavioralAnswers.slice();
      const selectedQs = answersCopy[valueIndex].selectedQuestions.slice();
      const idx = selectedQs.indexOf(questionIndex);
      if (idx > -1) selectedQs.splice(idx, 1);
      else selectedQs.push(questionIndex);
      answersCopy[valueIndex].selectedQuestions = selectedQs;
      return { ...f, behavioralAnswers: answersCopy };
    });
  };

  const updateBehavioralNote = (valueIndex, field, text) => {
    setFormData((f) => {
      const answersCopy = f.behavioralAnswers.slice();
      answersCopy[valueIndex].notes[field] = text;
      return { ...f, behavioralAnswers: answersCopy };
    });
  };

  // Handle signature upload logic
  const handleSignatureUpload = (role, e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setSignatures((prev) => ({
          ...prev,
          [role]: ev.target.result,
        }));
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image file for the signature.");
    }
  };

  const handleShare = () => {
    const email = prompt("Enter email address to share the interview assessment:");
    if (!email) return alert("Email is required.");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return alert("Enter a valid email.");

    const subject = encodeURIComponent("Interview Assessment Form");
    const bodyLines = [
      `Candidate Name: ${formData.candidateName}`,
      `Interviewer: ${formData.interviewerName}`,
      `Position: ${formData.position}`,
      `Location: ${formData.location}`,
      `Strengths: ${formData.strengths}`,
      `Areas of Improvement: ${formData.improvementAreas}`,
      `Final Recommendation: ${formData.finalRecommendation}`,
      `Overall Comments: ${formData.overallComments}`,
      "",
      "Behavioral Answers:",
    ];

    formData.behavioralAnswers.forEach((answer, idx) => {
      bodyLines.push(initialValuesData[idx].title + ":");
      answer.selectedQuestions.forEach((qi) => {
        bodyLines.push("- " + initialValuesData[idx].questions[qi]);
      });
      bodyLines.push(`Notes - Circumstance: ${answer.notes.circumstance}`);
      bodyLines.push(`Notes - Action: ${answer.notes.action}`);
      bodyLines.push(`Notes - Result: ${answer.notes.result}`);
      bodyLines.push("");
    });

    const body = encodeURIComponent(bodyLines.join("\n"));
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading2}>Interview Assessment Form - Entry Level</h2>

      <label style={styles.inputLabel}>Candidate Name:</label>
      <input
        type="text"
        value={formData.candidateName}
        onChange={(e) => updateField("candidateName", e.target.value)}
        style={styles.inputStyle}
      />

      <label style={styles.inputLabel}>Date of Interview:</label>
      <input
        type="date"
        value={formData.interviewDate}
        onChange={(e) => updateField("interviewDate", e.target.value)}
        style={styles.inputStyle}
      />

      <label style={styles.inputLabel}>Interviewer:</label>
      <input
        type="text"
        value={formData.interviewerName}
        onChange={(e) => updateField("interviewerName", e.target.value)}
        style={styles.inputStyle}
      />

      <label style={styles.inputLabel}>Position:</label>
      <input
        type="text"
        value={formData.position}
        onChange={(e) => updateField("position", e.target.value)}
        style={styles.inputStyle}
      />

      <label style={styles.inputLabel}>Location:</label>
      <select
        value={formData.location}
        onChange={(e) => updateField("location", e.target.value)}
        style={styles.inputStyle}
      >
        <option value="">-- Select Location --</option>
        {[
          "U2",
          "U4",
          "U5",
          "U6",
          "U7",
          "U8",
          "U9",
          "U10",
          "U11",
          "U12",
          "U14",
          "U15",
          "U16",
          "SAL",
          "SED",
          "STC",
          "PLD 59A",
          "PLD A1",
          "PLDC",
          "CRP",
        ].map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      <h3 style={{ ...styles.heading2, marginTop: 32 }}>Position-Specific Competencies</h3>
      <table style={styles.tableStyle}>
        <thead>
          <tr>
            <th style={styles.thStyle}>Competency</th>
            <th style={styles.thStyle}>Comments</th>
            <th style={styles.thStyle}>5</th>
            <th style={styles.thStyle}>4</th>
            <th style={styles.thStyle}>3</th>
            <th style={styles.thStyle}>2</th>
            <th style={styles.thStyle}>1</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3, 4, 5].map((num) => (
            <tr key={num}>
              <td style={styles.tdStyle}>
                Competency {num}
              </td>
              <td style={styles.tdStyle}>
                <textarea style={styles.textareaStyle} rows={3} />
              </td>
              {[5, 4, 3, 2, 1].map((val) => (
                <td
                  key={val}
                  style={{ ...styles.tdStyle, textAlign: "center" }}
                >
                  <input type="radio" name={`comp${num}`} value={val} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ ...styles.heading2, marginTop: 32 }}>Behavioral Interview Questions</h3>
      <p style={{ fontStyle: "italic", color: "#555" }}>
        Behavioural interview questions use real past experiences to predict how someone might
        perform in the future.
      </p>
      <p style={{ fontStyle: "italic", color: "#555", marginBottom: 10 }}>
        Select one question from the list below and use it with all candidates for this role to
        maintain a fair and consistent interview process.
      </p>

      {initialValuesData.map((value, idx) => (
        <div key={value.id} style={styles.questionBlock}>
          <h4 style={styles.questionBlockTitle}>{value.title}</h4>
          {value.questions.map((q, qi) => (
            <label
              key={qi}
              style={{
                display: "flex",
                alignItems: "flex-start",
                marginBottom: 8,
                cursor: "pointer",
                color: "#333",
                fontWeight: 400,
              }}
            >
              <input
                type="checkbox"
                checked={formData.behavioralAnswers[idx].selectedQuestions.includes(qi)}
                onChange={() => toggleBehavioralQuestion(idx, qi)}
                style={{ marginRight: 8, marginTop: 6 }}
              />
              <div style={{ lineHeight: 1.4 }}>{q}</div>
            </label>
          ))}
          <div style={{ marginTop: 12, marginBottom: 6, fontWeight: 600 }}>
            Interview Notes:{" "}
            <span
              style={{
                fontStyle: "italic",
                color: "#555",
                marginLeft: 8,
                fontSize: 13,
              }}
            >
              Mention what is the circumstance, action taken by the candidate and what was the
              result
            </span>
          </div>
          <table style={styles.carTable}>
            <thead>
              <tr>
                <th style={styles.carTableTh}>Circumstance</th>
                <th style={styles.carTableTh}>Action</th>
                <th style={styles.carTableTh}>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                {["circumstance", "action", "result"].map((field) => (
                  <td key={field} style={styles.carTableTd}>
                    <textarea
                      rows={3}
                      value={formData.behavioralAnswers[idx].notes[field]}
                      onChange={(e) => updateBehavioralNote(idx, field, e.target.value)}
                      style={{
                        width: "100%",
                        height: "100px",
                        resize: "vertical",
                        borderRadius: 4,
                        border: "1px solid #aaa",
                      }}
                    />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ))}

      <label style={styles.inputLabel}>Strengths:</label>
      <textarea
        style={styles.textareaStyle}
        value={formData.strengths}
        onChange={(e) => updateField("strengths", e.target.value)}
      />

      <label style={styles.inputLabel}>Areas of Improvement:</label>
      <textarea
        style={styles.textareaStyle}
        value={formData.improvementAreas}
        onChange={(e) => updateField("improvementAreas", e.target.value)}
      />

      <h3 style={{ ...styles.heading2, marginTop: 40 }}>Final Recommendation</h3>
      <div
        style={{
          backgroundColor: "white",
          border: "1px solid #ccc",
          borderRadius: 10,
          padding: 16,
          marginBottom: 32,
          boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
        }}
      >
        {["Selected", "On Hold", "Rejected"].map((opt) => (
          <label key={opt} style={{ display: "block", marginBottom: 8, cursor: "pointer" }}>
            <input
              type="radio"
              name="finalRecommendation"
              value={opt}
              checked={formData.finalRecommendation === opt}
              onChange={(e) => updateField("finalRecommendation", e.target.value)}
              style={{ marginRight: 8 }}
            />
            {opt}
          </label>
        ))}
      </div>

      <label style={styles.inputLabel}>Overall Comments:</label>
      <textarea
        style={styles.textareaStyle}
        value={formData.overallComments}
        onChange={(e) => updateField("overallComments", e.target.value)}
      />

      <h3 style={{ ...styles.heading2, marginTop: 40 }}>Signatures</h3>
      <table style={styles.signatureTable}>
        <thead>
          <tr>
            <th style={styles.signatureTh}>Hiring Manager</th>
            <th style={styles.signatureTh}>Reviewing Manager</th>
            <th style={styles.signatureTh}>Division HR</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            {/* Hiring Manager Signature */}
            <td style={styles.signatureBox}>
              {signatures.hiringManager ? (
                <label style={{ cursor: "pointer", display: "block", height: "100%" }}>
                  <img
                    src={signatures.hiringManager}
                    alt="Hiring Manager signature"
                    style={styles.signatureImg}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSignatureUpload("hiringManager", e)}
                    style={{ display: "none" }}
                  />
                </label>
              ) : (
                <div style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <span style={{ color: "#bbb", fontSize: 13 }}>No signature</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSignatureUpload("hiringManager", e)}
                    style={{ marginTop: 4 }}
                  />
                </div>
              )}
            </td>
            <td style={styles.signatureBox}>
              {signatures.reviewingManager ? (
                <label style={{ cursor: "pointer", display: "block", height: "100%" }}>
                  <img
                    src={signatures.reviewingManager}
                    alt="Reviewing Manager signature"
                    style={styles.signatureImg}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSignatureUpload("reviewingManager", e)}
                    style={{ display: "none" }}
                  />
                </label>
              ) : (
                <div style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <span style={{ color: "#bbb", fontSize: 13 }}>No signature</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSignatureUpload("reviewingManager", e)}
                    style={{ marginTop: 4 }}
                  />
                </div>
              )}
            </td>
            <td style={styles.signatureBox}>
              {signatures.divisionHR ? (
                <label style={{ cursor: "pointer", display: "block", height: "100%" }}>
                  <img
                    src={signatures.divisionHR}
                    alt="Division HR signature"
                    style={styles.signatureImg}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSignatureUpload("divisionHR", e)}
                    style={{ display: "none" }}
                  />
                </label>
              ) : (
                <div style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <span style={{ color: "#bbb", fontSize: 13 }}>No signature</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSignatureUpload("divisionHR", e)}
                    style={{ marginTop: 4 }}
                  />
                </div>
              )}
            </td>
          </tr>
        </tbody>
      </table>

      <div style={styles.btnGroup}>
        <button style={styles.btn} onClick={() => alert("Form submitted successfully!")}>
          Submit
        </button>
        <button style={{ ...styles.btn, backgroundColor: "#1e4489" }} onClick={handleShare}>
          Share via Email
        </button>
      </div>
    </div>
  );
}
