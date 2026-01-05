
const Greeting = (props) => {
  return (
    <div style={{ backgroundColor: "red", width:850,marginLeft:200,}}>
      <h1>
        Hello , {props.name} {props.surname} {props.age} years old !
      </h1>
      <h2>This is was not there {props.newName}</h2>
    </div>
  );
}

export default Greeting
