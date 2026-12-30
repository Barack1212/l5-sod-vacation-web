export const subjects = [
  {
    id: "software-development",
    slug: "software-development",
    title: "Software Development",
    description:
      "Learn the basics of building software, writing clean code, testing programs, and working with version control.",
    topics: [
      {
        title: "Software Development Life Cycle (SDLC)",
        content:
          "The SDLC is the process teams follow to plan, design, build, test, deploy, and maintain software. Common stages include requirement analysis, system design, implementation, testing, deployment, and maintenance. Popular models include Waterfall for fixed plans and Agile for iterative work.",
      },
      {
        title: "Version Control with Git",
        content:
          "Git tracks changes made to source code over time. Developers use repositories to store project files, commits to save snapshots of changes, and branches to work on new features without breaking the main code. Commands like git add, git commit, git push, and git pull are used every day.",
      },
      {
        title: "Testing and Debugging",
        content:
          "Testing checks that software works the way it should before users rely on it. Unit tests check small functions, integration tests check how parts work together, and user acceptance tests check real user needs. Debugging is the process of finding and fixing errors in code.",
      },
      {
        title: "Object-Oriented Programming",
        content:
          "Object-oriented programming organizes code using classes and objects. A class acts as a blueprint, while an object is an instance created from that class. The four main principles are encapsulation, inheritance, polymorphism, and abstraction.",
      },
    ],
  },
  {
    id: "database-systems",
    slug: "database-systems",
    title: "Database Systems",
    description:
      "Understand how data is stored, organized, protected, and queried using relational databases and SQL.",
    topics: [
      {
        title: "Relational Database Basics",
        content:
          "A relational database stores data in tables made of rows and columns. Each row is a record and each column is a field. A primary key uniquely identifies each row in a table, and a foreign key connects a record in one table to a record in another table.",
      },
      {
        title: "SQL Queries and Commands",
        content:
          "SQL stands for Structured Query Language. It is used to create tables and manage data. Common commands include SELECT to read data, INSERT to add rows, UPDATE to change existing rows, DELETE to remove rows, and WHERE to filter results.",
      },
      {
        title: "Database Normalization",
        content:
          "Normalization organizes tables to reduce duplicate data and prevent update errors. First Normal Form removes repeating groups, Second Normal Form removes partial dependencies, and Third Normal Form removes transitive dependencies.",
      },
      {
        title: "Data Integrity and Security",
        content:
          "Databases must keep data accurate and safe from unauthorized access. Constraints such as NOT NULL, UNIQUE, and CHECK enforce valid data. Regular backups, user roles, permissions, and parameterized queries help protect data from loss and SQL injection attacks.",
      },
    ],
  },
];
