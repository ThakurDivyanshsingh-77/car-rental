import Car from "../models/Car.js";

// @desc    Fetch all cars
// @route   GET /api/cars
// @access  Public
const getCars = async (req, res) => {
  try {
    const cars = await Car.find({});
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Fetch single car
// @route   GET /api/cars/:id
// @access  Public
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (car) {
      res.json(car);
    } else {
      res.status(404).json({ message: "Car not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Create a car
// @route   POST /api/cars
// @access  Private/Admin
const createCar = async (req, res) => {
  try {
    const {
      name,
      brand,
      model,
      pricePerDay,
      fuelType,
      transmission,
      seats,
      location,
      image,
    } = req.body;

    const car = new Car({
      name: name || "Sample Name",
      brand: brand || "Sample Brand",
      model: model || "Sample Model",
      pricePerDay: pricePerDay || 0,
      fuelType: fuelType || "Petrol",
      transmission: transmission || "Manual",
      seats: seats || 5,
      location: location || "Sample Location",
      image: image || "/images/sample.jpg",
    });

    const createdCar = await car.save();
    res.status(201).json(createdCar);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Update a car
// @route   PUT /api/cars/:id
// @access  Private/Admin
const updateCar = async (req, res) => {
  try {
    const {
      name,
      brand,
      model,
      pricePerDay,
      fuelType,
      transmission,
      seats,
      location,
      image,
      available,
    } = req.body;

    const car = await Car.findById(req.params.id);

    if (car) {
      car.name = name || car.name;
      car.brand = brand || car.brand;
      car.model = model || car.model;
      car.pricePerDay = pricePerDay || car.pricePerDay;
      car.fuelType = fuelType || car.fuelType;
      car.transmission = transmission || car.transmission;
      car.seats = seats || car.seats;
      car.location = location || car.location;
      car.image = image || car.image;
      if (available !== undefined) {
        car.available = available;
      }

      const updatedCar = await car.save();
      res.json(updatedCar);
    } else {
      res.status(404).json({ message: "Car not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Delete a car
// @route   DELETE /api/cars/:id
// @access  Private/Admin
const deleteCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (car) {
      await Car.deleteOne({ _id: car._id });
      res.json({ message: "Car removed" });
    } else {
      res.status(404).json({ message: "Car not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export { getCars, getCarById, createCar, updateCar, deleteCar };
