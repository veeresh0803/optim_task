import { Component } from "react";

import './index.css';

class Login extends Component {
    state = {
        username: "",
        password: ""
    };
    handleInputChange = (event) => {
        const { name, value } = event.target;
        this.setState({ [name]: value });
    }
    handleSubmit = async (event) => {
        event.preventDefault();
        const { username, password, } = this.state;
        try {
            const response = await fetch('http://localhost:3000/login/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            }); 
            if (response.ok) {
                const data = await response.json();
                alert(data);
                console.log('Login successful');
                console.log(data);
                window.location.href = '/';
            }
            else {
                const errorData = await response.json();
                alert(`Error: ${errorData}`);
            }
        } catch (error) {
            console.error('Error during login:', error);
            alert('An error occurred. Please try again later.');
        }
    }

    render() {
        return (
            <div className="login-con">
                <h1>Login</h1>
            <form onSubmit={this.handleSubmit} className="form-el">
                <div className="username-con">
                    <label className="label-el">

                        Username:
                        <input
                        className="input-el"
                            type="text"
                            name="username"
                            value={this.state.username}
                            onChange={this.handleInputChange}
                        />  
                    </label>
                </div>
                <div className="username-con">
                    <label className="label-el">
                        Password:
                        <input
                        className="input-el"
                            type="password"
                            name="password"
                            value={this.state.password}
                            onChange={this.handleInputChange}
                        />
                    </label>
                </div>
                <button type="submit">Login</button>        
            </form>
            </div>
        )
    }
}

export default Login;