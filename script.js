
const output = document.getElementById("output");

function showSystem() {
    output.innerHTML = `
        <h2>System Information</h2>
        <p class="muted">DEMO DATA — simulated environment</p>
        <p>Operating System: <span class="data">Fedora Linux (sample)</span></p>
        <p>Architecture: <span class="data">x86_64 (sample)</span></p>
        <p>Hostname: <span class="data">portpeek-demo</span></p>
        <p>Python Version: <span class="data">3.x (sample)</span></p>
        <p>CPU Cores: <span class="data">4 (sample)</span></p>
        <p>Memory: <span class="data">4 GB (sample)</span></p>
    `;
}

function showUSB() {
    output.innerHTML = `
        <h2>USB Inspector</h2>
        <p class="muted">DEMO DATA — simulated USB devices</p>

        <p><span class="data">[1]</span> USB Keyboard</p>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;Bus: 001 &nbsp; Device: 003</p>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;Vendor ID: 046D &nbsp; Product ID: C31C</p>

        <p><span class="data">[2]</span> USB Optical Mouse</p>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;Bus: 001 &nbsp; Device: 004</p>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;Vendor ID: 046D &nbsp; Product ID: C077</p>

        <p><span class="data">[3]</span> USB Flash Drive</p>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;Bus: 002 &nbsp; Device: 002</p>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;Vendor ID: 0781 &nbsp; Product ID: 5567</p>
    `;
}
