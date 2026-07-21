//Data mockup
const users = [
    { id: 101, name: "Somchai", role: "admin" },
    { id: 102, name: "Somsri", role: "user" },
]

module.exports = {
    findAll: () => users,
    findById: (id) => users.find((u) => u.id === parseInt(req.params.id)),
    filterByName: (keyword) => users.filter(u => u.name.toLowerCase().includes(keyword.toLowerCase())),
};


