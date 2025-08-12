<section class="get-quote">
    <div class="container">
        <div class="get-quote-bg">
            <div class="row justify-content-center">
                <div class="col-xl-6 col-lg-6 col-md-5">
                </div>
                <div class="col-xl-6 col-lg-6 col-md-7">
                    <div class="form-right">
                        <h3>Got an Idea? <span>Let’s get started</span></h3>
                        <form method="POST" action="signup" class="needs-validation" novalidate="">
                            <div class="row">
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label>Your Name*</label>
                                        <input type="text" class="form-control" name="name" pattern="[A-Za-z ]+"
                                            placeholder="Enter your name" required="">
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label>Your Email*</label>
                                        <input type="email" class="form-control" name="email"
                                            pattern="[^\s@]+@[a-zA-Z]+[^0-9@]+\.[cC][oO][mM]$"
                                            placeholder="Enter email here" required="">
                                    </div>
                                </div>
                                <div class="col-md-12">
                                    <div class="form-group">
                                        <label>Contact No*</label>
                                        <input type="number" class="form-control" name="phone"
                                            onkeypress="if(this.value.length==12) return false;"
                                            placeholder="Enter Contact No" required="">
                                    </div>
                                </div>
                                <div class="col-md-12">
                                    <div class="form-group">
                                        <label>Message</label>
                                        <textarea class="form-control"
                                            onkeypress="if(this.value.length==250) return false;" name="message"
                                            rows="3" cols="50" placeholder="Enter Your Message"></textarea>
                                    </div>
                                </div>
                                <div class="col-md-12">
                                    <div class="form-group">
                                        <div class="col-md-12">
                                            <button type="submit">Submit <img src="assets/images/arrow.webp" alt=""
                                                    class="animate-div"></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>