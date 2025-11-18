async function createDummy() {
    const res = await fetch("/dummy", {   // <=== NO localhost needed
        method: "POST"
    });

    const data = await res.json();
    document.getElementById("msg").innerText = data.message;
}

async function deleteDummy() {
    const res = await fetch("/delete", {
        method: "DELETE"
    });

    const data = await res.json();
    document.getElementById("msg").innerText = data.message;
}

