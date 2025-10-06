import React from "react";
import "./App.css";
import "./Appv2.css";

const App = () => {
    return (
        <div className="base">
            <main>
                <div className="container">
                    <div className="topform">
                        <div className="addButton">
                            <button className="addBtn">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M3 13h8v8h2v-8h8v-2h-8V3h-2v8H3z"></path>
                                </svg>
                            </button>
                        </div>
                        <div className="title">
                            <h2>accounts</h2>
                        </div>
                        <div className="search">
                            <input
                                type="text"
                                className="input"
                                placeholder="Type Something..."
                            />
                        </div>
                    </div>
                    <div className="bottomform">
                        <div className="tableform">
                            <table class="accountsTable">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>1</td>
                                    <td>John Doe</td>
                                    <td>johnd</td>
                                    <td>john@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Jane Smith</td>
                                    <td>janes</td>
                                    <td>jane@example.com</td>
                                    <td><button>Edit</button></td>
                                </tr>
                            </tbody>
                        </table>
                        </div>
                    </div>
                </div>
            </main>

            <nav className="sidebar">
                <ul>
                    <li>
                        <button
                            className="toggle-btn"
                            onClick={(event) => {
                                const toggleButton = event.currentTarget;
                                const sidebar =
                                    document.querySelector(".sidebar");

                                sidebar.classList.toggle("close");
                                toggleButton.classList.toggle("rotate-toggle");
                            }}
                        >
                            <svg
                                width="24"
                                height="24"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                id="injected-svg"
                            >
                                {/* Boxicons v3.0 https://boxicons.com | License https://docs.boxicons.com/free */}
                                <path d="M12.71 16.29 8.41 12l4.3-4.29-1.42-1.42L5.59 12l5.7 5.71z" />
                                <path d="M16.29 6.29 10.59 12l5.7 5.71 1.42-1.42-4.3-4.29 4.3-4.29z" />
                            </svg>
                        </button>
                        <span className="logo">
                            <h2>MIKA CO</h2>
                        </span>
                    </li>
                    <li className="active">
                        <a href="#">
                            <svg
                                width="24"
                                height="24"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                id="injected-svg"
                            >
                                {/* Boxicons v3.0 https://boxicons.com | License https://docs.boxicons.com/free */}
                                <path d="M3 13h1v7c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-7h1c.4 0 .77-.24.92-.62.15-.37.07-.8-.22-1.09l-8.99-9a.996.996 0 0 0-1.41 0l-9.01 9c-.29.29-.37.72-.22 1.09s.52.62.92.62Zm9-8.59 6 6V20H6v-9.59z" />
                            </svg>
                            <span>HOME</span>
                        </a>
                    </li>

                    <button
                        className="dropDown-btn"
                        onClick={(event) => {
                            const button = event.currentTarget;
                            const subMenu = button.nextElementSibling;

                            subMenu.classList.toggle("show");

                            const arroSvg = button.querySelector(".arrow");
                            arroSvg.classList.toggle("rotate");
                        }}
                    >
                        <svg
                            width="24"
                            height="24"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            id="injected-svg"
                        >
                            {/* Boxicons v3.0 https://boxicons.com | License https://docs.boxicons.com/free */}
                            <path d="m20,11h-6c-.55,0-1,.45-1,1v8c0,.55.45,1,1,1h6c.55,0,1-.45,1-1v-8c0-.55-.45-1-1-1Zm-1,8h-4v-6h4v6Z" />
                            <path d="m10,15h-6c-.55,0-1,.45-1,1v4c0,.55.45,1,1,1h6c.55,0,1-.45,1-1v-4c0-.55-.45-1-1-1Zm-1,4h-4v-2h4v2Z" />
                            <path d="m20,3h-6c-.55,0-1,.45-1,1v4c0,.55.45,1,1,1h6c.55,0,1-.45,1-1v-4c0-.55-.45-1-1-1Zm-1,4h-4v-2h4v2Z" />
                            <path d="m10,3h-6c-.55,0-1,.45-1,1v8c0,.55.45,1,1,1h6c.55,0,1-.45,1-1V4c0-.55-.45-1-1-1Zm-1,8h-4v-6h4v6Z" />
                        </svg>
                        <span>Dashboard</span>
                        <svg
                            className="arrow"
                            width="24"
                            height="24"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            {/* Boxicons v3.0 https://boxicons.com | License https://docs.boxicons.com/free */}
                            <path d="m12 15.41 5.71-5.7-1.42-1.42-4.29 4.3-4.29-4.3-1.42 1.42z" />
                        </svg>
                    </button>

                    <ul className="sub-menu">
                        <div>
                            <li>
                                <a href="#">Folder</a>
                            </li>
                            <li>
                                <a href="#">Document</a>
                            </li>
                            <li>
                                <a href="#">Project</a>
                            </li>
                        </div>
                    </ul>
                    <li>
                        <a href="#">
                            <svg
                                width="24"
                                height="24"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                id="injected-svg"
                            >
                                {/* Boxicons v3.0 https://boxicons.com | License https://docs.boxicons.com/free */}
                                <path d="m19,4h-2v-2h-2v2h-6v-2h-2v2h-2c-1.1,0-2,.9-2,2v14c0,1.1.9,2,2,2h14c1.1,0,2-.9,2-2V6c0-1.1-.9-2-2-2ZM5,20v-12h14v-2,14s-14,0-14,0Z" />
                                <path d="M7 11H9V13H7z" />
                                <path d="M11 11H13V13H11z" />
                                <path d="M15 11H17V13H15z" />
                                <path d="M7 15H9V17H7z" />
                                <path d="M11 15H13V17H11z" />
                                <path d="M15 15H17V17H15z" />
                            </svg>
                            <span>Calender</span>
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    );
};
export default App;
