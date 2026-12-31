import { asyncHandler } from "../utils/asyncHandler.js";


const registerUser = asyncHandler(async (req, res) => {
    return res.status(200).json({
        message: "api chal rahi hai vedant!!!"
    })
})

export { registerUser, }