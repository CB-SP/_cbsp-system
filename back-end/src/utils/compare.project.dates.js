const compareDates = (start_date, end_date) => {
    if (!start_date || !end_date) {
        return true
    }
    
    const current_date = new Date()
    const start = new Date(start_date)
    const end = new Date(end_date)

    current_date.setHours(0, 0, 0, 0)
    start.setHours(0, 0, 0, 0)
    end.setHours(0, 0, 0, 0)

    if (start < current_date) {
        return false
    }

    if (start > end) {
        return false
    }

    return true
}

export default compareDates