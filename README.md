FACEBOOK PROFILE EXPLORER README

PROJECT DESCRIPTION

The Facebook Profile Explorer is a web application that allows users to retrieve and display their Facebook profile information using the Facebook Graph API. The application provides a user-friendly interface where users can enter their Facebook access token and view comprehensive profile details including personal information, contact details, location data, and profile picture. The application is built using HTML, CSS, and JavaScript and communicates directly with Facebook's Graph API to fetch real-time user data.

API DETAILS USED

The application utilizes the Facebook Graph API version 24.0 to retrieve user profile information. The base URL for API requests is https://graph.facebook.com/v24.0. The main endpoint used is the /me endpoint which requires an access token for authentication. The application requests the following fields from the API: id, name, email, picture, first_name, last_name, middle_name, birthday, gender, location, hometown, and link. The API request is made using a GET method with the access token passed as a query parameter. The application handles various API response scenarios including successful data retrieval, invalid token errors, permission denied errors, and bad request errors.

INSTRUCTIONS TO RUN THE PROJECT

To run the Facebook Profile Explorer project, navigate to the facebook directory within your project folder. Open the index.html file directly in your web browser by double-clicking on it or right-clicking and selecting Open with your preferred browser. The application will load in your browser. To obtain a Facebook access token, visit the Facebook Graph API Explorer at https://developers.facebook.com/tools/explorer. Select your app, choose the required permissions such as email, public_profile, and user_location, then generate an access token. Enter the access token in the input field on the web page and click the Get My Profile button. The application will fetch and display your profile information. Use the Clear button to reset the form and start over.

SCREENSHOTS INCLUDED

Screenshot 1: Main Interface
The main interface displays the Facebook Profile Explorer header with an input field for the access token and two buttons: Get My Profile and Clear. The interface uses a clean design with Facebook's signature blue color scheme.

Screenshot 2: Profile Display
After entering a valid access token and clicking Get My Profile, the application displays a profile card showing the user's profile picture, name, Facebook ID, email address, first name, last name, middle name, birthday, gender, location, hometown, and profile link.

Screenshot 3: Error Handling
When an invalid access token is entered or an API error occurs, the application displays an error message explaining the issue, such as Invalid access token or Permission denied, helping users understand what went wrong.

Screenshot 4: Loading State
While fetching data from the Facebook API, the application shows a loading spinner with the message Loading profile to indicate that the request is in progress.

MEMBERS LISTED AND ROLES


-Edrich Charls Cresencia: API & Authentication Handler

-Abigail Gaspar: JavaScript Logic / Data Processing

-Francheska Zyrill Cuaton: UI & CSS Designer 

-Karylle De Guzman: GitHub & Documentation Manager
