const courses = [
  {
    name: "JavaScript",
    price: 1000,
    rating: 4.5,
    isAvailable: false,
    Languages: ["English", "Malayalam"],
    mentor: { name: "Subin", contact: "99-22-12546" },
    icon: "fa-brands fa-js",
    color: "#f7df1e", // JS Yellow
  },
  {
    name: "React",
    price: 1500,
    rating: 4.7,
    isAvailable: true,
    Languages: ["English", "Tamil"],
    mentor: { name: "Anjali", contact: "88-11-22334" },
    icon: "fa-brands fa-react",
    color: "#61dafb", // React Blue
  },
  {
    name: "Node.js",
    price: 1200,
    rating: 4.6,
    isAvailable: true,
    Languages: ["English", "Spanish"],
    mentor: { name: "Carlos", contact: "77-33-44556" },
    icon: "fa-brands fa-node",
    color: "#339933", // Node Green
  },
  {
    name: "Python",
    price: 900,
    rating: 4.8,
    isAvailable: true,
    Languages: ["English", "French"],
    mentor: { name: "Marie", contact: "66-44-55667" },
    icon: "fa-brands fa-python",
    color: "#3776ab", // Python Blue
  },
  {
    name: "UI/UX Design",
    price: 2000,
    rating: 4.9,
    isAvailable: true,
    Languages: ["English"],
    mentor: { name: "David", contact: "55-66-77889" },
    icon: "fa-solid fa-pen-nib",
    color: "#ff61f6", // UI/UX Pink/Purple
  },
];

const formatName = (name) => name.charAt(0).toUpperCase() + name.slice(1);

function createCourseCard(course) {
  // Use inline style for the specific color variable to let CSS use it for hover
  return `
    <div class="course-card" style="--course-color: ${course.color}">
      <div class="card-header">
        <div class="course-icon" style="color: ${course.color}"><i class="${course.icon}"></i></div>
        <span class="price-tag">₹${course.price}</span>
      </div>
      <h3>${formatName(course.name)}</h3>
      <ul class="course-details">
        <li><i class="fa-solid fa-star rating"></i> <span>${Math.round(course.rating * 10) / 10} Rating</span></li>
        <li><i class="fa-solid fa-language"></i> <span>${course.Languages.join(", ")}</span></li>
        <li><i class="fa-solid fa-chalkboard-user"></i> <span>${formatName(course.mentor.name)}</span></li>
      </ul>
      <div class="card-footer">
        <a href="#" class="btn" style="background-color: ${course.color}">View Details</a>
      </div>
    </div>
  `;
}

function displayCourses(courses) {
  const courseContainer = document.getElementById("course-container");
  courseContainer.innerHTML = ""; // to clear previous content

  courses.forEach((course) => {
    courseContainer.innerHTML += createCourseCard(course);
  });
}

function findTopRatedCourse(courses) {
  const top = courses.reduce((topCourse, course) => {
    return topCourse.rating > course.rating ? topCourse : course;
  });
  return top;
}

function displayTopRatedCourse(courses) {
  const topRatedCourse = findTopRatedCourse(courses);
  const topCourseContainer = document.getElementById("top-course-container");
  topCourseContainer.innerHTML = createCourseCard(topRatedCourse);
}

const diaplayCourseCount = (courses) => {
  const countContainer = document.getElementById("course-count");
  countContainer.innerText = `${courses.length} courses available`;
};

function getSearchResult(arr, query) {
  const result = arr.filter((item) => {
    return item.name.toLowerCase().includes(query.toLowerCase())
  })

  // Toggle Top Rated section visibility
  const topRatedSection = document.querySelector('.top-rated-section');
  if (query.trim() === "") {
    topRatedSection.style.display = "block";
  } else {
    topRatedSection.style.display = "none";
  }

  displayCourses(result)
  diaplayCourseCount(result)
}

function initPage() {
  diaplayCourseCount(courses);

  displayCourses(courses); //when the function is called page will load with course details

  displayTopRatedCourse(courses);

  const searchInput = document.querySelector("#search");
  searchInput.addEventListener("input", (event) => {
    getSearchResult(courses, event.target.value);
  })
}
initPage();
