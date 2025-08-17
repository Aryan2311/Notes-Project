const NOTES_DB_USERNAME=process.env.NOTES_DB_USERNAME
const NOTES_DB_PASSWORD=process.env.NOTES_DB_PASSWORD
const NOTES_DB_NAME=process.env.NOTES_DB_NAME

db = db.getSiblingDB(NOTES_DB_NAME);
console.log(`Creating user for database: ${NOTES_DB_NAME}`);
db.createUser({
  user: NOTES_DB_USERNAME,
  pwd: NOTES_DB_PASSWORD,
    roles: [
        { role: "readWrite", db: NOTES_DB_NAME }
    ]
});