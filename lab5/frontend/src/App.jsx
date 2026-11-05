function Product(props) {
  return (
    <div className="max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        {props.name}
      </h1>

      <div className="my-4 aspect-square w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
        <img
          src={props.image || ""}
          alt={props.name || "Product image"}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">
          ₹{props.price}
        </h3>
        <h4 className="flex items-center gap-1 text-sm font-medium text-amber-500">
          ⭐{" "}
          <span className="text-slate-700 dark:text-slate-300">
            {props.rating}/5
          </span>
        </h4>
      </div>

      {props.review && (
        <p className="mt-3 text-sm italic text-slate-600 dark:text-slate-400">
          "{props.review}"
        </p>
      )}
    </div>
  );
}
function Hello() {
  return (
    <>
      <h1>Learning react is easy</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis,
        sunt.
      </p>
    </>
  );
}
function App() {
  const item = {
    name: "iPhone 17",
    price: 80000,
    rating: 4.6,
    review: 1500,
  };
  const item2 = {
    name: "iPhone 18 pro",
    price: 180000,
    rating: 4.8,
    review: 800,
  };
  return (
    <>
      <Product {...item} />
      <Hello />
      <h1>Hello To React</h1>
      <h2> I am a component</h2>
      <Hello />
      <Product {...item2} />
    </>
  );
}

export default App;

// when any js function return html contents directly, called components.
// Component must return html and start with capital letter.
