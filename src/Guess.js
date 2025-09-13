import { useState } from "react"

function Guess() {

    const [input,setinput] = useState("")
    const [chance,setchance] = useState(5)
    const [score,setscore] = useState(0)
    const [message,setmessage] = useState("")
    const [max,setmax] = useState(10)
    const [hint,sethint] = useState("")
    const [generate,setgenerate] = useState("")
    const [status,setstatus] = useState("Let's Start .....")
    const [iswrong,setiswrong] = useState(false)

    const handletry = () => {
        setinput("")
        setchance(5)
        setscore(0)
        setgenerate(null)
        setstatus("Let's Start .....")
        sethint("")
        setmessage("")
        setmax(10)
        setiswrong(false)
    }

    const handleinput = (event) => {
        setinput(event.target.value)
    }
    const handlehint = () => {
        sethint(`⚠️ Between 0 to ${max}`)
    }
    const handleeasy = () => {
        setmessage("Guess a number between 0 - 10")
        setmax(10)
    }
    const handlemedium = () => {
        setmessage("Guess a number between 0 - 50")
        setmax(50)
        setchance(7)
    }
    const handledifficult = () => {
        setmessage("Guess a number between 0 - 100")
        setmax(100)
        setchance(10)
    }

    const handlecheck = () => {
        if(chance === 0) {
            alert("No Chance Left Game Over 😢")
            setinput("")
            return
        }

        if(!input.trim()) {
            alert("Please enter a number to continue")
            return
        }
        
    const random = Math.floor(Math.random()*max)+1
    setgenerate(random)

    if (parseInt(input) === random) {
        setstatus("✅ Correct Guess!")
        setscore(score+1)
        setiswrong(false)
    }
    else {
        setstatus("❌ Wrong Guess!")
        setchance(chance-1)
        setiswrong(true)

        setTimeout(() => {
            setiswrong(false)
        }, 1000)
    }
    setinput("")
    }

    return(<div className="bg-black w-full h-screen p-2 lg:p-5 text-white flex items-center justify-center">
        <div className="relative w-[100%] h-[80%] lg:w-[90%] lg:h-full rounded p-1 lg:p-3 overflow-hidden">
            <div className="absolute inset-0 border-2 lg:border-4 border-white rounded animate-run-border pointer-events-none"></div>
            <div className="relative z-10 bg-slate-950 w-full h-full p-1 lg:p-3 rounded">
                <div className="flex justify-between items-center lg:mt-5">
                    <button onClick={handletry} className="bg-black px-2 py-1 text-base lg:text-3xl font-medium rounded shadow-white shadow-lg">Try Again !</button>
                    <button className="font-medium text-xs lg:text-base underline underline-offset-8 animate-bounce" onClick={handlehint}>Hint 💡</button>
                </div>
                <p className="text-right">{hint}</p>
                <div className="my-10">
                    <h1 className="text-base lg:text-3xl font-medium text-center">Levels !!!</h1>
                    <div className="flex justify-center items-center gap-10 font-medium my-3">
                    <label>
                        <input type="radio" name="level" onClick={handleeasy}></input> Easy
                    </label>
                    <label>
                        <input type="radio" name="level" onClick={handlemedium}></input> Medium
                    </label>
                    <label>
                        <input type="radio" name="level" onClick={handledifficult}></input> Difficult
                    </label>
                    </div>
                    <p className="text-center">{message}</p>
                </div>
                <div className="my-10 flex justify-center items-center">
                    <h1 className={`bg-black text-center text-xl lg:text-3xl px-3 py-1 font-medium lg:px-10 lg:py-5 rounded border border-white ${iswrong ? "shadow-lg shadow-red-700" : ""}`}>{generate? `Generated Number : ${generate}`:"🎯 Guess the number"}</h1>
                </div>
                <div className="flex justify-between lg:justify-around items-center">
                    <div className="text-center">
                        <h1 className="text-base lg:text-xl font-medium mb-5">Enter Your Guess 👇</h1>
                        <input value={input} onChange={handleinput} className="w-16 h-10 p-1 lg:w-24 lg:h-12 border border-white shadow-white shadow-lg bg-black mb-5 lg:p-3" type="number"></input><br></br>
                        <button onClick={handlecheck} className="bg-white text-black text-base p-1 lg:text-lg lg:px-3 lg:py-1 shadow-white shadow font-medium">Check !</button>
                    </div>
                    <div>
                        <h1 className="text-base lg:text-xl font-medium mb-5">{status}</h1>
                        <h1 className="text-base lg:text-xl font-medium mb-5">❤️Chances : {chance}</h1>
                        <h1 className="text-base lg:text-xl font-medium">🏆Score : {score}</h1>
                    </div>
                </div>
            </div>
        </div>
    </div>)
}

export default Guess