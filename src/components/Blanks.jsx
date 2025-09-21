
export default function Blanks(){

    const word = "CANADA"
    const wordDisplay = word.split("").map(l => {
    return <div className="letter">
        {l}
        </div>}
)
    

    return <div className="letters">
        {wordDisplay}
    </div>
 
}