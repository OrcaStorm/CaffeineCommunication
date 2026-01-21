function generateInfographic() {
    const studentName = document.getElementById('studentName').value || 'Student Name';
    const classPeriod = document.getElementById('classPeriod').value || 'Period #';
    const projectDate = document.getElementById('projectDate').value || new Date().toISOString().split('T')[0];

    const infographicHTML = `
        <div class="infographic-header">
            <div class="infographic-title">Cell Communication Project</div>
            <div class="infographic-subtitle">What Happens When Pathways are Disrupted?</div>
            <div class="infographic-subtitle">Caffeine's Effect on Adenosine Signaling</div>
            <div class="student-info">
                <strong>${studentName}</strong> • ${classPeriod} • ${formatDate(projectDate)}
            </div>
        </div>

        <div class="section">
            <div class="section-title">PART 1 — Signaling Pathway Model</div>
            <div class="pathway-diagram">
                <div class="pathway-component">
                    <div class="component-box component-circle ligand">Adenosine</div>
                    <div class="component-label">Ligand<br>(outside cell)</div>
                </div>
                <div class="arrow">→</div>
                <div class="pathway-component">
                    <div class="component-box receptor">A1 Receptor</div>
                    <div class="component-label">Receptor<br>(cell membrane)</div>
                </div>
                <div class="arrow">→</div>
                <div class="pathway-component">
                    <div class="component-box component-circle gprotein">G Protein</div>
                    <div class="component-label">Signal Relay<br>(G protein)</div>
                </div>
                <div class="arrow">→</div>
                <div class="pathway-component">
                    <div class="component-box enzyme disrupted">Adenylyl Cyclase</div>
                    <div class="component-label">Signal Relay<br>(Enzyme)</div>
                </div>
                <div class="arrow blocked-arrow">⤫</div>
                <div class="pathway-component">
                    <div class="component-box component-circle messenger">cAMP</div>
                    <div class="component-label">Signal Relay<br>(Second messenger)</div>
                </div>
                <div class="arrow">→</div>
                <div class="pathway-component">
                    <div class="component-box response">Sleep Response</div>
                    <div class="component-label">Cellular<br>Response</div>
                </div>
            </div>
            <p style="text-align: center; font-size: 12px; color: #64748b; margin-top: 10px;">
                <strong>Note:</strong> Caffeine blocks adenosine receptors, disrupting the enzyme step and preventing normal sleep signaling.
            </p>
        </div>

        <div class="section">
            <div class="section-title">PART 2 — Normal Cell Communication</div>
            <div class="content-grid">
                <div class="content-card">
                    <h4>🧪 Signaling Molecule (Ligand)</h4>
                    <p><strong>Adenosine</strong> is the signaling molecule that comes from neurons in the brain during normal cellular activity and metabolism. As we stay awake longer, adenosine accumulates in brain regions responsible for sleep-wake regulation, particularly in the basal forebrain and hypothalamus. This buildup of adenosine serves as the body's natural "sleep pressure" signal.</p>
                </div>
                <div class="content-card">
                    <h4>😴 Normal Cellular Response</h4>
                    <p>When adenosine binds to A1 adenosine receptors, it activates inhibitory G proteins that decrease adenylyl cyclase activity, reducing cAMP levels in the cell. This reduction in cAMP leads to decreased neuronal excitability and increased drowsiness. The normal cellular response promotes sleep and allows the brain to clear accumulated adenosine during rest periods.</p>
                </div>
            </div>
        </div>

        <div class="section">
            <div class="section-title">PART 3 — Disrupted Cell Communication</div>
            <div class="content-grid">
                <div class="disruption-card content-card">
                    <h4>⚠️ Disrupted Step</h4>
                    <p><strong>The receptor binding step is disrupted.</strong> Caffeine acts as a competitive antagonist at A1 adenosine receptors, binding to the same site as adenosine but without activating the receptor. This prevents adenosine from binding and blocks the normal inhibitory signaling cascade that would typically promote sleep.</p>
                </div>
                <div class="disruption-card content-card">
                    <h4>🚫 Process Disruption</h4>
                    <p><strong>G protein activation can no longer occur normally.</strong> With caffeine blocking the receptors, adenosine cannot bind and activate the inhibitory G proteins that would normally decrease adenylyl cyclase activity. This means cAMP levels remain elevated instead of decreasing, keeping neurons more excitable and preventing the sleep-promoting cellular response.</p>
                </div>
            </div>
            <div class="content-card disruption-card">
                <h4>🧠 Effects on Organism</h4>
                <p><strong>This disruption explains caffeine's stimulant effects.</strong> The blocked adenosine signaling prevents the natural accumulation of sleep pressure, resulting in increased alertness, reduced fatigue, and difficulty falling asleep. These effects can last 3-6 hours as caffeine gradually clears from the system, explaining why consuming caffeine late in the day can interfere with nighttime sleep patterns.</p>
            </div>
        </div>

        <div class="section">
            <div class="section-title">PART 4 — Deeper Analysis: Receptor Type</div>
            <div class="analysis-section">
                <h4>🔬 A1 Adenosine Receptor (GPCR) Analysis</h4>
                <p>The A1 adenosine receptor is a <strong>G-protein coupled receptor (GPCR)</strong> that spans the cell membrane seven times and couples to inhibitory G proteins (Gi/Go subtype). This receptor type is crucial for understanding caffeine's mechanism because GPCRs undergo conformational changes when activated by their natural ligand, which caffeine prevents by occupying the binding site without causing activation. The competitive antagonism occurs because both adenosine and caffeine have similar molecular structures that allow them to bind to the same receptor site, but only adenosine can trigger the conformational change needed for G protein activation. This explains why caffeine's effects are dose-dependent and can be overcome by higher concentrations of adenosine, demonstrating classic competitive inhibition kinetics at the molecular level.</p>
            </div>
        </div>

        <div class="sources-section">
            <h3>Sources & Works Cited</h3>
            <div class="source-item">
                <strong>National Institute of Health (NIH).</strong> "Caffeine and Adenosine Receptors in Sleep Regulation." 
                <em>National Center for Biotechnology Information</em>, 
                <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3621648/" target="_blank">
                    https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3621648/
                </a>
            </div>
            <div class="source-item">
                <strong>Khan Academy.</strong> "Cell Signaling Pathways." 
                <em>Khan Academy Biology</em>, 
                <a href="https://www.khanacademy.org/science/biology/cell-signaling" target="_blank">
                    https://www.khanacademy.org/science/biology/cell-signaling
                </a>
            </div>
            <div class="source-item">
                <strong>Mayo Clinic.</strong> "Caffeine: How much is too much?" 
                <em>Mayo Clinic Health Information</em>, 
                <a href="https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/caffeine/art-20045678" target="_blank">
                    https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/caffeine/art-20045678
                </a>
            </div>
        </div>
    `;

    const infographicDiv = document.getElementById('infographic');
    infographicDiv.innerHTML = infographicHTML;
    infographicDiv.style.display = 'block';

    // Show export button
    document.querySelector('.export-btn').style.display = 'block';

    // Scroll to infographic
    infographicDiv.scrollIntoView({ behavior: 'smooth' });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function exportToPDF() {
    const infographic = document.getElementById('infographic');

    // Use html2canvas to capture the infographic
    html2canvas(infographic, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
    }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');

        // Create PDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');

        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;

        let position = 0;

        // Add first page
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        // Add additional pages if needed
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        // Save the PDF
        const studentName = document.getElementById('studentName').value || 'Student';
        const fileName = `${studentName.replace(/\s+/g, '_')}_Cell_Communication_Project.pdf`;
        pdf.save(fileName);
    }).catch(error => {
        console.error('Error generating PDF:', error);
        alert('Error generating PDF. Please try again or use your browser\'s print function.');
    });
}

// Set today's date as default
document.addEventListener('DOMContentLoaded', function () {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('projectDate').value = today;
});