import { Button } from "./components/Button";

function App() {
    return (
        <div>
            <Button rounded={true}>Este botón esta redondeado</Button>
            <Button variant="outline">Botón default</Button>
            <Button variant="destructive" rounded={false}>Botón sin redondeo</Button>
        </div>
    );
}

export default App;