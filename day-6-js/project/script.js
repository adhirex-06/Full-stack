let students = [];
        let processedResults = [];

        function addStudent() {
            const name = document.getElementById("name").value.trim();
            const regNo = document.getElementById("regNo").value.trim();
            const mark = Number(document.getElementById("mark").value);

            if (name === "" || regNo === "" || isNaN(mark)) {
                alert("All fields are required");
                return;
            }

            if (mark < 0 || mark > 100) {
                alert("Mark must be between 0 and 100");
                return;
            }

            students.push({ name, regNo, mark });
            displayTable();
            calculateAnalysis();

            document.getElementById("name").value = "";
            document.getElementById("regNo").value = "";
            document.getElementById("mark").value = "";
        }

        function displayTable() {
            const tableBody = document.getElementById("studentTable");
            tableBody.innerHTML = "";

            students.forEach(s => {
                tableBody.innerHTML += `
                    <tr>
                        <td>${s.name}</td>
                        <td>${s.regNo}</td>
                        <td>${s.mark}</td>
                    </tr>`;
            });
        }

        function calculateAnalysis() {
            const marks = students.map(s => s.mark);

            const total = marks.reduce((sum, m) => sum + m, 0);
            const avg = (total / marks.length).toFixed(2);

            document.getElementById("analysis").innerHTML = `
                <p><strong>Average:</strong> ${avg}</p>
                <p><strong>Highest:</strong> ${Math.max(...marks)}</p>
                <p><strong>Lowest:</strong> ${Math.min(...marks)}</p>`;
        }




        async function processGrades() {


            const response = await fetch(
                "data:application/json," + encodeURIComponent(JSON.stringify(students))
            );

            const data = await response.json();


            const withBonus = data.map(s => ({
                name: s.name,
                original: s.mark,
                bonus: Math.min(s.mark * 1.1, 100)
            }));


            const passed = withBonus.filter(s => s.bonus > 60);

 
            const avg = passed.reduce((sum, s) => sum + s.bonus, 0) / (passed.length || 1);

            processedResults = passed.map(s => ({
                ...s,
                status: "PASS"
            }));

            displayProcessed();
            alert("Processed Average: " + avg.toFixed(2));
        }

        function displayProcessed() {
            const body = document.getElementById("processedTable");
            body.innerHTML = "";

            processedResults.forEach(s => {
                body.innerHTML += `
                <tr>
                    <td>${s.name}</td>
                    <td>${s.original}</td>
                    <td>${s.bonus.toFixed(2)}</td>
                    <td>${s.status}</td>
                </tr>`;
            });
        }


        function downloadJSON() {
            const json = JSON.stringify(processedResults, null, 2);
            const blob = new Blob([json], { type: "application/json" });

            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = "student_results.json";
            link.click();
        }