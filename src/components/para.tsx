
interface Props {
  PARAGRAPH: any,
  input: String,
  foundIndex: number | null

}
const paragragh : React.FC<Props>= ({PARAGRAPH, input, foundIndex}) => {
  return (
    <>
    <input type="text" onChange={e=>PARAGRAPH(e.target.value)} />
      {input && (
        foundIndex !== null ? (
          <div>
            <strong>La palabra existe</strong> Posición: {foundIndex}
          </div>
        ) : (
          <div>
            <strong>No existe la palabra exacta en el párrafo.</strong>
          </div>
        )
      )}
    </>
  )
}

export default paragragh