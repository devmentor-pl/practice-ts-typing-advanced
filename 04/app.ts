type User = {
    id?: number;
    firstName: string;
    lastName: string;
    birthDate: string;
    login: string;
    email: string;
    passwordHash: string;
  };
  
  const API_URL = "http://localhost:3001/users";
  
  async function hashPassword(password: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }
  
  async function register(userData: Omit<User, 'id' | 'passwordHash'> & { password: string }) {
    const passwordHash = await hashPassword(userData.password);
    const userToSave: User = {
      ...userData,
      passwordHash
    };
  
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userToSave)
    });
  
    if (!res.ok) throw new Error("Błąd podczas rejestracji");
    console.log("Zarejestrowano:", await res.json());
  }
  
async function login(loginOrEmail: string, password: string) {
    const passwordHash = await hashPassword(password);
  
    const res = await fetch(
      `${API_URL}?${loginOrEmail.includes('@') ? 'email' : 'login'}=${loginOrEmail}&passwordHash=${passwordHash}`
    );
  
    const users = await res.json() as User[];
  
    if (users.length > 0) {
      console.log("Zalogowano jako:", users[0].firstName);
    } else {
      console.log("Niepoprawne dane logowania.");
    }
  }
  
  
  
  
  register({
    firstName: "Karolina",
    lastName: "Jankowska",
    birthDate: "1996-05-22",
    login: "karolina96",
    email: "karolina@example.com",
    password: "qwerty"
  });
  
  setTimeout(() => {
    login("karolina96", "qwerty");
    login("karolina@example.com", "qwerty"); 
    login("karolina96", "poiuyt");
  }, 2000);
  