import React from 'react'
interface Props {
    handleSubmit: (e: React.FormEvent) => void,
    setInput: React.Dispatch<React.SetStateAction<string>>,
    input: string
}
const form = ({ handleSubmit, setInput, input }: Props) => {
    return (
        <>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                />
                <button type='submit'>Comprobar</button>
            </form>
        </>
    )
}

export default form