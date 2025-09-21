
export default function Keyboard(){

    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    const alphabetDisp = alphabet.split("").map((l,i) => {

        return <button key={i} className="keys">{l}</button>

    })

    return <div className="keyboard">
        {alphabetDisp}
    </div>

}