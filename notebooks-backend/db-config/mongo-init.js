const NOTEBOOKS_DB_USERNAME=process.env.NOTEBOOKS_DB_USERNAME
const NOTEBOOKS_DB_PASSWORD=process.env.NOTEBOOKS_DB_PASSWORD
const NOTEBOOKS_DB_NAME=process.env.NOTEBOOKS_DB_NAME

db = db.getSiblingDB(NOTEBOOKS_DB_NAME);
console.log(`Creating user for database: ${NOTEBOOKS_DB_NAME}`);
db.createUser({
  user: NOTEBOOKS_DB_USERNAME,
  pwd: NOTEBOOKS_DB_PASSWORD,
    roles: [
        { role: "readWrite", db: NOTEBOOKS_DB_NAME }
    ]
});