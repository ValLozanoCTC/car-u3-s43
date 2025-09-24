import "./MyComponent.css";
// 1. Definir la funcion y dar el nombre en PascalCase
function MyComponent({ name, age, favoriteFood, favoriteColor }) {
  // 2. OPCIONALMENTE agregamos logica

  // 3. Return con JSX.
  return (
    <>
      <h3 className="greet">
        Hola me llamo {name}, tengo {age} años, mi color favorito es{" "}
        {favoriteColor} y mi comida favorita es {favoriteFood}
      </h3>
      <p className="text">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta omnis
        fugit beatae distinctio maiores iure quo est, praesentium similique qui
        at illum facilis fugiat, nulla aut explicabo vitae doloribus quis?
      </p>
    </>
  );
}

// 4. Exportar el componente para poder usarlo en otros archivos
export default MyComponent;
