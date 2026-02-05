import streamlit as st
import requests
import json

st.title("Gemini API Wrapper Client")
st.write("Enter text below to test your deployed API endpoint.")

# Replace this with your *deployed* public API URL (e.g., Vercel URL)
API_ENDPOINT = "https://your-deployed-api-url.com" 
API_KEY_FOR_EVALUATION = "YOUR_EVALUATION_API_KEY"

user_input = st.text_input("Enter your prompt:")

if st.button("Submit to API"):
    if user_input and API_ENDPOINT != "https://your-deployed-api-url.com":
        try:
            # Data payload matching the server.js structure
            payload = {"prompt": user_input}
            headers = {
                "Content-Type": "application/json",
                # You might need to add an 'X-API-Key' header if your server checks it
                # 'X-API-Key': API_KEY_FOR_EVALUATION
            }

            response = requests.post(API_ENDPOINT, data=json.dumps(payload), headers=headers)
            
            if response.status_code == 200:
                result = response.json()
                st.success(f"Success! Model Used: **{result['modelUsed']}**")
                st.markdown("**Response Text:**")
                st.code(result['text'])
            else:
                st.error(f"API Error: {response.status_code} - {response.text}")
        except requests.exceptions.RequestException as e:
            st.exception(e)
    else:
        st.warning("Please enter a prompt and configure your API endpoint URL.")
