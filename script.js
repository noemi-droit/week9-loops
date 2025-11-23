// Select the container where the song will be displayed
const container = document.getElementById("song");

// Loop that generates the 99 verses
for (let i = 99; i >= 1; i--) {
    let verse = `
        <p>
            ${i} bottle${i !== 1 ? "s" : ""} of beer on the wall, ${i} bottle${i !== 1 ? "s" : ""} of beer.<br>
            Take one down and pass it around,
            ${i - 1 === 0 ? "no more bottles" : (i - 1) + " bottle" + (i - 1 !== 1 ? "s" : "")} of beer on the wall.
        </p>
    `;
    container.innerHTML += verse;
}

// Final verse
container.innerHTML += `
    <p>
        No more bottles of beer on the wall, no more bottles of beer.<br>
        Go to the store and buy some more, 99 bottles of beer on the wall.
    </p>
`;


