import './App.css';

function Profile() {
  return (
    <div className="name">
      <img id="Senku"
        src="https://preview.redd.it/cvdh6mmaxwz51.jpg?width=2835&format=pjpg&auto=webp&s=407c7cf12cdecc6a4d401206c3354ce3b9e69f92"
        alt="Senku Ishigami"
      />
      <img id="Chrome"
        src="https://i.pinimg.com/736x/56/11/92/56119224e3c9dc87bb91a4809f2cae75.jpg"
        alt="Chrome"
      />
      <img id="Gen"
        src="https://preview.redd.it/zlxktj5itud71.jpg?width=640&crop=smart&auto=webp&s=fedcb381def8912c009498d249c66a96bbe0d702"
        alt="Chrome"
      />
    </div>

  );
}

export default function Gallery() {
  return (
    <div>
      <section>
        <div className='text'>
          <h1>Amazing scientists of Dr. Stone</h1>
        </div>
      </section>
      <Profile />
      <section>
        <div className='text'>
          <h1>Dr. Stone Trio</h1>
        </div>
      </section>
      <Profile />
    </div>
  );
}

