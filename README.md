# Library Catalog

A digital management system designed to track a personal or small-group library collection. This project focuses on CRUD operations to manage book inventory, borrower information, and checkout statuses efficiently using React and PocketBase.

## Instructions for Build and Use

Steps to build and/or run the software:

1. **Clone the Repository**: Download the source code to your local machine.
2. **Initialize Backend**: Navigate to the backend folder and start your PocketBase executable (`./pocketbase serve`).
3. **Install Dependencies**: Run `npm install` in the root directory to install necessary React and Vite packages.
4. **Launch Dev Server**: Run `npm run dev` to view the application in your browser.

Instructions for using the software:

1. **Add Books**: Use the submission form to add new titles, authors, and ISBNs to the catalog.
2. **Search Collection**: Use the search bar to filter books by category or availability.
3. **Manage Status**: Toggle the "Checked Out" status to keep track of physical book locations and borrower info.

## Development Environment

To recreate the development environment, you need the following software and/or libraries with the specified versions:

* **React**: 18.x
* **Vite**: 5.x (Lite configuration)
* **PocketBase**: 0.22.x
* **Node.js**: 20.x

## Useful Websites to Learn More

I found these websites useful in developing this software:

* [Vite Documentation](https://vitejs.dev/)
* [PocketBase Docs](https://pocketbase.io/docs/)
* [React Hooks Reference](https://react.dev/reference/react)

## Future Work

The following items I plan to fix, improve, and/or add to this project in the future:

* [ ] Integrate an Open Library API for automatic book data fetching via ISBN.
* [ ] Implement a barcode scanner feature using the device camera.
* [ ] Add user profiles for multiple library members to track borrowing history.