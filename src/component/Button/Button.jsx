import "./Button.css";

function Button(props) {
  return <button className={`button bg-${props.bg} white`}>{props.text}</button>;
}

export default Button;
