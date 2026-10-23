const compareDates = (start_date, end_date) => {
    if (!start_date || !end_date) {
        return true
    }
    
    const start = new Date(start_date)
    const end = new Date(end_date)

    if (start > end) {
        return false
    }

    return true
}

export default compareDates