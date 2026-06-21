import { Link } from "react-router-dom";
const Card = () => {
  return (
    <>
      <article
        className="w-80 rounded-s-md bg-gray-800 text-gray-200 
      flex flex-col justify-center items-center gap-5 px-4 py-6">
        <h1 className="text-gray-300 text-2xl font-semibold">News Flash</h1>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsam, quis.
          Quis nulla hic quibusdam? Mollitia voluptatem nostrum delectus! Iusto
          temporibus expedita enim maiores fugit! Praesentium beatae suscipit
          maxime quisquam quasi.
        </p>
        <Link className="text-gray-900 bg-white rounded-sm inline px-6 py-2 mt-10 font-thin italic">
          Find out more
        </Link>
      </article>
    </>
  );
};
export default Card;
