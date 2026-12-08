# BizInspectIDChicago
## Welcome!
This app is made for Chico State CSCI-370 Introduction to databases. Its meant to be a way to look through the city of chicago's data sets regarding business's and food inspections, through the web browser. This connects to a local docker
container containing a postgreSQL database.

## Tech Stack
| Technology | Purpose | Purpose Explained |
| --- | --- | --- |
| PostgreSQL + Docker | Database | Hosts the database |
| pgAdmin 4 | Database Tool | Used for querying and customizing the database |
| Node.js / npm | Server | Node allows JavaScript to be run outside the web browser; npm allows for extra packages to be installed to add functionality |
| Vite | Server | Acts as a server, hosts the webpage, and automatically updates the page whenever code is updated |
| PostgresApi (pg) | Server: Npm package | Allows Node to send SQL queries to Postgres |
| Javascript | Client and Server | The programming language of the web |
| Svelte | Client: UI | UI Compiler, allows for the creation of pages and components that use HTML, CSS, and JavaScript. |
| Svelte Kit | Client and Server | Framework for the application; provides web app routing. |
| Simple Table (Svelte) | Client | Takes the objects given by pg and displays them in a table with built-in pagination and sorting. |
| Tailwind CSS | Client: styling | A specialized CSS library used for styling the webpage |
| Flowbite Svelte | Client: Styling | A library of pre-built styles for Svelte to easily incorporate. |

## Application
This acts as a locally hosted webpage to allow the user to quickly view each table of the database; of course, Docker has to be running the actual container for this to work. The app mainly relies on the pg (postgresql api) to send the SQL queries to the Docker container and then send the data back to the app as an object and to pass that to simple-table to display it. Simple Table is quite a versatile npm package, as it allows for the data to be split into pages and for it to be sorted when a column header is clicked. This is planned to have some preset queries to allow inexperienced users to look through the data and to allow experienced users to write custom SQL queries to look through more of the data. For now, it simply displays the actual tables: SELECT * FROM <table_name>. For future development looking toward adding more queries and a way for the user to write their own searches and maybe do their own SQL, but of course that opens the project up to SQL injection attacks or malicious SQL statements. As the current scope of the project is to work/view the database in the browser, we will see if we should add the ability for the user to write their own SQL queries or if we should just have pre-done queries that the user can then write in their own names or ID’s to search for. This also features a sources page to allow visitors to click links to the specific sections of the Chicago City Website that contain the original CSV files that were used for this database. Also uses a .env file for the database connection (username and password).

## Starting the App
To start the server: first run the Docker container containing the database
Open a CLI in the code directory, then run this command: “npm run dev – –open”
Wait for it to load; “– –open” automatically opens the local page directly in the browser
There is a home page, a page for each table in the database (4 in total), and a sources page that links to the Chicago City website that contains all 4 CSV files this database was originally based on.

## Future Plans
- Add a text box for writing your own queries
- Add more queries to the dropdown
- Add a way to more easily view the violations text instead of just resizing the columns
- Add a description to the homepage
- Add a footer
- Improve styling and UI
- Add a dark mode

## Developers
Jace Crawford, Joseph Calloway, Sven Salyard

## Sources
- Food Inspection dataset:
https://data.cityofchicago.org/Health-Human-Services/Food-Inspections/4ijn-s7e5/about_data

- Business License dataset: 
https://data.cityofchicago.org/Community-Economic-Development/Business-Licenses/r5kz-chrr/about_data

- Business Owners dataset:
https://data.cityofchicago.org/Community-Economic-Development/Business-Owners/ezma-pppn/about_data
