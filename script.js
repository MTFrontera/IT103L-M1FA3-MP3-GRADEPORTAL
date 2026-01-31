function calculateAverage() {
    const m = parseFloat(document.getElementById("math").value);
    const s = parseFloat(document.getElementById("science").value);
    const e = parseFloat(document.getElementById("english").value);
    const resultDiv = document.getElementById("gradeResult");

    if (isNaN(m) || isNaN(s) || isNaN(e)) {
        resultDiv.innerHTML = "<p style='color:red; margin-top:10px;'>Error: Missing Grades</p>";
        return;
    }

    const average = (m + s + e) / 3;
    let remark = average >= 75 ? "PASSED" : "FAILED";
    let color = average >= 75 ? "#16a34a" : "#dc2626";

    resultDiv.innerHTML = `
        <div style="margin-top:20px; border-top: 2px solid #eee; padding-top:10px;">
            <p><strong>Final Average:</strong> ${average.toFixed(2)}%</p>
            <p style="color:${color}; font-weight:bold; font-size: 1.2rem;">REMARK: ${remark}</p>
        </div>
    `;
}