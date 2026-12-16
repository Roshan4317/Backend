


## echo # Prints output to the terminal, similar to console.log() in JavaScript.

## pwd # Displays the path of the current working directory.

## whoami # Displays the username of the current user.

## ls # list

## cd / # Changes the current directory to the root directory.

## cd ../ # Moves one level up to the parent directory.

## cd ~ # Changes the current directory to the user's home directory.

## cd # Also takes us to the user's home directory.

## cd - # Returns to the previously visited directory.

## Tab completion

- cd + Space + Tab → Suggests or autocompletes directory names.
- Pressing Tab twice displays available options when multiple matches exist.

## Directory Symbols

~ # Home directory
/ # Root directory parent Directory
. # Current directory
.. # Parent directory


## Basic Commands

mkdir backend         # Creates a new directory named backend.

cp app.js index.js    # Copies app.js to index.js, keeping the original file.

mv app.js backend/    # Moves app.js into the backend directory.

mv app.js server.js   # Renames app.js to server.js.

rm app.js             # Deletes the specified file.

rm -r backend         # Deletes the directory and all its contents recursively.

Important Note: When we delete files or directories using the rm command in the terminal, they do not go to the Recycle Bin or Trash. They cannot be easily recovered, so we should always double-check before deleting anything.

## Viewing and Editing Files with Commands (cat, nano, vim)
