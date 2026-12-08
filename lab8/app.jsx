export default function App() {
    let counter = 10;
    counter++;
    console.log('counter:', counter);
}

return (
    <>
    <h1>Hello React</h1>
    {/*Booklist/> */}
    <h2>Counter: {counter}</h2>
    <button onClick={() => console.log('clicked')}>Click Me</button>
    </>
)