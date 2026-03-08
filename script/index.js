const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(json => displayLesson(json.data))
}
const loadLevelWord = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    // console.log(url)
    fetch(url)
        .then(res => res.json())
        .then(data => displayLevenWord(data.data))

}

// {
//     "word": "Sincere",
//     "meaning": "সত্‍ / আন্তরিক",
//     "pronunciation": "সিনসিয়ার",
//     "level": 1,
//     "sentence": "He gave a sincere apology.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "honest",
//         "genuine",
//         "truthful"
//     ],
//     "id": 19
// }
const wordDetail = async(id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    // console.log(url)
    const res = await fetch(url);
    const detail = await res.json();
    displayWordDetail(detail.data);
}
const displayWordDetail = (word)=>{
    // console.log(word)
    const detailBOx = document.getElementById("details-container");
    detailBOx.innerHTML = `<div class="">
                        <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
                    </div>
                    <div class="">
                        <h2 class=" font-bold">Meaning</h2>
                        <p class="font-bangla font-bold">${word.meaning}</p>
                    </div>
                    <div class="">
                        <h2 class=" font-bold">Example</h2>
                        <p>${word.sentence}</p>
                    </div>
                    <div class="">
                        <h2 class=" font-bold">সমার্থক শব্দ গুলো</h2>
                        <p class="gap-4">${word.synonyms}</p>
                    </div>
    
    `

    document.getElementById("my_modal_5").showModal();
}
const displayLevenWord = (words) => {
    // console.log(words)()
    const wordContainer = document.getElementById('word-container')
    wordContainer.innerHTML = '';
    // {
    //     "id": 107,
    //     "level": 2,
    //     "word": "Talk",
    //     "meaning": "কথা বলা",
    //     "pronunciation": "টক"
    // }

    if (words.length === 0) {
        wordContainer.innerHTML = `<div class="font-bangla  text-center col-span-full rounded-xl py-10 space-y-6">
        <img class = "mx-auto" src="./assets/alert-error.png" alt="">
            <p class="text-gray-500 text-xl font-medium">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি। !!</p>
            <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান।</h2>
        </div>
        `
    }
    for (word of words) {
        // console.log(word)
        const card = document.createElement('div');
        card.innerHTML = `<div class="bg-white rounded-xl shadow-sm text-center py-10 px-5">
            <h2 class="text-2xl font-bold">${word.word}</h2>
            <p class="font-semibold">Meaning /Pronounciation</p>
            <div class="font-bangla font-medium text-2xl">" ${word.word} / ${word.pronunciation} "</div>
            <div class="flex justify-between items-center ">
                <button onclick="wordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn  bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>    `
        wordContainer.append(card);
    }

}

const displayLesson = (lessons) => {
    // console.log(lessons)
    const levelContainer = document.getElementById('level-container');
    levelContainer.innerHTML = '';

    for (lesson of lessons) {
        // console.log(lesson)
        const btnDiv = document.createElement('div');
        btnDiv.innerHTML = `<button onclick = "loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary">
    <i class="fa-solid fa-circle-question">
    </i>Lesson ${- lesson.level_no}</button>
    `
        levelContainer.append(btnDiv);
    }


}



loadLessons();