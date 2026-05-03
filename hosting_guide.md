# How to Host your Express API and list it on RapidAPI

Now that you have a working "Weather Mock API" locally, the next step is to make it publicly accessible on the internet. We will use **Render** (a popular and free hosting platform for Node.js apps) and then list the API on **RapidAPI**.

## Part 1: Push your code to GitHub

Before hosting, you need to push your project to a GitHub repository.

1. Create a GitHub account if you don't have one (https://github.com/).
2. Create a **New Repository** on GitHub (name it `weather-mock-api`).
3. Open your terminal in the `d:\test_rapid_api` folder and run these commands:

```bash
# Initialize git
git init

# Add a .gitignore file so you don't upload node_modules
echo "node_modules/" > .gitignore

# Commit your code
git add .
git commit -m "Initial commit of Weather Mock API"

# Link to your new GitHub repository (replace YOUR_USERNAME and YOUR_REPO)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

## Part 2: Deploy to Render (Free)

Render connects directly to your GitHub to deploy your app automatically.

1. Go to [Render.com](https://render.com/) and create an account.
2. Click **New** and select **Web Service**.
3. Connect your GitHub account and select your `weather-mock-api` repository.
4. Fill in the deployment details:
   - **Name**: `weather-mock-api` (or any unique name)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Scroll down to the **Free instance type** and click **Create Web Service**.
6. Wait 2-3 minutes. Render will build and start your application.
7. Once deployed, you'll see a URL at the top left (e.g., `https://weather-mock-api-xxxx.onrender.com`).
   - Copy this URL! This is your **Base URL**.

## Part 3: List your API on RapidAPI

Now that your API is live, you can monetize or share it on RapidAPI.

1. Go to [RapidAPI Studio](https://rapidapi.com/studio) and log in.
2. Click **Add New API**.
3. Fill in the details:
   - **API Name**: Weather Mock API
   - **Short Description**: A simple API to get random mock weather data for any city.
   - **Category**: Weather
4. Once created, go to the **Settings** tab.
   - Under **Base URL**, paste the Render URL you copied earlier (e.g., `https://weather-mock-api-xxxx.onrender.com`).
5. Go to the **Endpoints** tab and click **Create Endpoint**:
   - **Name**: `Get Weather by City`
   - **Description**: Returns mock weather data for a specific city.
   - **Method**: `GET`
   - **Path**: `/api/weather/{city}`
   - *Add `city` as a path parameter so users can input a city name.*
6. Add another Endpoint:
   - **Name**: `Get Popular Cities Weather`
   - **Description**: Returns a list of mock weather data for a few popular cities.
   - **Method**: `GET`
   - **Path**: `/api/weather`
7. Click **Save** for your endpoints.

> [!TIP]
> You can test your endpoints right there in RapidAPI Studio! RapidAPI will automatically route the requests to your Render URL.

## Conclusion

Your API is now hosted and listed on RapidAPI! You can navigate to the **Monetization** tab in RapidAPI Studio to set up pricing plans (e.g., a Free plan for up to 100 requests/month, and paid plans for more).
