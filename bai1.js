function footToMeter(foot) {
    return 0.305 * foot;
}

// Hàm đổi từ meters sang feet
function meterToFoot(meter) {
    return 3.279 * meter;
}

// Xử lý khi bấm nút đổi sang meters
function chuyenMeters() {
    let foot = document.getElementById("inputFeet").value;
    let meter = footToMeter(foot);
    document.getElementById("resultMeter").innerText =
        foot + " feet = " + meter.toFixed(3) + " meters";
}

// Xử lý khi bấm nút đổi sang feet
function chuyenFeet() {
    let meter = document.getElementById("inputMeter").value;
    let foot = meterToFoot(meter);
    document.getElementById("resultFeet").innerText =
        meter + " meters = " + foot.toFixed(3) + " feet";
}
