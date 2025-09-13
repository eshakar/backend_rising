const getController = async (req, res) => {
    try {
        const books = await model.find();
        res.status(200).json({
            books: books
        })
    } catch (error) {
        res.status(500).json({
            error:error
        })
    }
}

module.exports=getController