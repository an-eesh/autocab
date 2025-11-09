const {PrismaClient}=require('../../generated/prisma')
const { sendResetEmail } = require('../../utils/emailService');
const bcrypt=require('bcrypt')
const crypto=require('crypto')

const prisma = new PrismaClient();

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check for existing username or email
    const existingUser = await prisma.users.findFirst({
      where: {
        OR: [
          { username: username },
          { email: email },
        ],
      },
    });

    if (existingUser) {
      return res.status(409).json({ message: "Username or email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.users.create({
      data: {
        username,
        email,
        password: hashedPassword,
      },
    });

    return res.status(201).json({
      message: "User registered successfully",
      user: {
        uid: user.uid,
        username: user.username,
        email: user.email,
      },
    });

  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validate input
    if (!password || (!username && !email)) {
      return res.status(400).json({ message: "Username or email and password are required" });
    }

    // Find user by username or email in a single query
    const existingUser = await prisma.users.findFirst({
      where: {
        OR: [
          { username: username || undefined },
          { email: email || undefined },
        ],
      },
    });

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Validate password
    const isPasswordValid = await bcrypt.compare(password, existingUser.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // Success response
    return res.status(200).json({
      message: "Login successful",
      user: {
        uid: existingUser.uid,
        username: existingUser.username,
        email: existingUser.email,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.forgetPassword=async(req,res)=>{
    try {
      const {email}=req.body

      if (!email) {
        return res.status(400).json({ message: "Email required" });
      }

      const existingUser=await prisma.users.findFirst({where:{email}})

      if (!existingUser) {
        return res.status(404).json({ message: "User not found" });
      }
      const token=crypto.randomBytes(32).toString('hex');
      const expiry = new Date(Date.now() + 60 * 60 * 1000);

      await prisma.users.update({
      where: { email },
      data: {
        resetToken: token,
        resetTokenExpiry: expiry,
        },
      });


      const resetLink = `http://localhost:5000/reset-password/${token}`;

      await sendResetEmail(email, resetLink);
      return res.status(200).json({ message: "Reset link sent successfully",email:email,token });

    } catch (error) {
      console.error("Forget password error:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
}

exports.resetPassword =async(req,res)=>{
    try {
    const { token } = req.params; 
    const { password } = req.body;

    if (!token) {
      return res.status(400).json({ message: "Token is required" });
    }

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    // Find user by token
    const user = await prisma.users.findFirst({ where: { resetToken: token } });
    if (!user) {
      return res.status(404).json({ message: "Invalid or expired token" });
    }

    // Hash the new password (bcrypt)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update password and remove reset token
    await prisma.users.update({
      where: { uid: user.uid },
      data: { password: hashedPassword, resetToken: null },
    });

    res.status(200).json({ message: "Password reset successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

// Example for GET
exports.checkRole = async (req, res) => {
  try {
    const { uid } = req.params; 

    console.log(uid);
    

    if (!uid) {
      return res.status(400).json({ message: "UID is required" });
    }

    if (isNaN(uid)) {
          return res.status(400).json({ message: "Invalid UID" });
    }

    const user = await prisma.users.findUnique({
      where: { uid: parseInt(uid) },
      select: { role: true },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ role: user.role });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};



exports.roleAssign=async(req,res)=>{
    try {
        const {uid,role}=req.body;
        const roleDefine=role=='driver'?'driver':'rider'
        const numericUid = parseInt(uid);
        if (isNaN(numericUid)) {
          return res.status(400).json({ message: "Invalid UID" });
        }

        const updatedUser = await prisma.users.update({
          where: { uid: numericUid },   
          data: { role: roleDefine },
        });
        res.status(200).json({ message: "Role assigned successfully", user: updatedUser });
    } catch (error) {
      if (error.code === "P2025") {  
        return res.status(404).json({ message: "User not found" });
      }
      console.log(error);
      res.status(500).json({ message: "Internal server error" });
    }
}