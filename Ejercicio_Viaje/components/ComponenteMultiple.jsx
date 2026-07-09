const ComponenteMultiple = ({ opcion, noches }) => {

  const calculaCosteHotel = () => {
    return <p>Coste alquiler hotel: {noches * 140}</p>;
  }

  const calculaAlquilerCoche = () => {
    let coste = noches * 40;
    if (noches > 7) coste -= 50;
    else if (noches > 3) coste -= 20;
    return <p>Coste alquiler coche: {coste}</p>;
  }

  return <div>{opcion === 1 ? calculaCosteHotel() :
    opcion === 2 ? calculaAlquilerCoche() : ''}</div>;
}

export default ComponenteMultiple;
