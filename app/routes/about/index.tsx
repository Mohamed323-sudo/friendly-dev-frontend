const aboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
      {/* Intro */}
      <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
        <img
          src="/images/profile.jpg"
          alt="profile"
          className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md"
        />
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Hey, I'm Mohamed
          </h1>
          <p className="text-gray-300 text-lg">
            Hi, I’m Mohamed, a passionate Web Developer dedicated to crafting
            clean, responsive, and user-friendly digital experiences. I
            specialize in building modern web applications that blend aesthetic
            design with powerful functionality.
          </p>
        </div>
      </div>
      {/* Bio section */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-white mb-4">My Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          My mission is to build digital experiences that empower people and
          businesses to thrive online. I believe technology should make life
          easier, not more complicated — so I focus on creating websites and
          applications that are intuitive, accessible, and impactful. I’m driven
          by a desire to bridge the gap between design and functionality,
          transforming ideas into solutions that look great and perform even
          better. Every line of code I write is aimed at delivering value,
          clarity, and purpose to users.
        </p>
      </div>
      {/* Tech stack */}
      <h2 className="text-2xl font-semibold text-white mb-4">Tech I Use</h2>
      <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
        {[
          "React",
          "Tailwind CSS",
          "VueJs",
          "AngularJs",
          "Laravel",
          "Springboot",
          "MongoDb",
          "Prisma",
          "Moongoose",
        ].map((tech) => (
          <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md ">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default aboutPage;
