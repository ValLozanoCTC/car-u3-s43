import "./App.css";
// Importando nuestro componente
import MyComponent from "./components/MyComponent";

// 1. Definir la funcion y dar el nombre en PascalCase
function App() {
  // 2. OPCIONALMENTE agregamos logica

  /*
  3. Return con JSX. JSX SOLO VA EN EL RETORNO. El retorno es la parte que se RENDERIZA. Siempre deben retornar UN elemento contenedor.
  */
  return (
    <>
      {/* Usando el componente */}
      <MyComponent
        name="Valeria"
        age={24}
        favoriteFood="Lasagna"
        favoriteColor="rosa humo pastel"
      />
      <MyComponent
        name="Ashley"
        age={19}
        favoriteFood="Arroz con mariscos"
        favoriteColor="blanco"
      />
      <h1>Vite + React</h1>
    </>
  );
}

// 4. Exportar el componente para poder usarlo en otros archivos
export default App;
