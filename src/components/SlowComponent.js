//  /components/SlowComponent.js
// artificially slow component

async function delay(timeout) {
  return new Promise((resolve) => {
    setTimeout(resolve, timeout);
  });
}

export async function SlowComponent() {
  // slow because of a delay, or fetching lots of data over the network or from a database
  await delay(8000);

  return (
    <div>
      <h2>
        <marquee>
          {"NOW I'M HERE!".split("").map((letter, i) => (
            <span
              key={i}
              className="text-7x1 font-bold
	text-blue-600 inline-block animate-bounce
	hover:text-sky-500 transition-colors"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {letter}
            </span>
          ))}
        </marquee>
      </h2>
      <p className="text-green-400">
        I am very slow to load, but here I am at last!
      </p>
    </div>
  );
}
